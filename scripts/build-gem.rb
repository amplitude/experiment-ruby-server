# frozen_string_literal: true

require 'digest'
require 'rubygems/package'

def check_file(path)
  abort "Unsafe gem input: #{path}" unless File.file?(path) && File.realpath(path) == File.expand_path(path) && File.stat(path).nlink == 1
end

# The gemspec executes Ruby and requires the version file. Check both before loading either.
spec_path = 'amplitude-experiment.gemspec'
version_path = 'lib/experiment/version.rb'
check_file(spec_path)
check_file(version_path)
beta = ENV.fetch('BRANCH') == 'beta'
# The historical beta gemspec also packages native evaluation binaries.
legacy = beta && Digest::SHA256.file(spec_path).hexdigest == 'c0498e8d12f9699431a7518f231c467f11421a2ec02a58542e39204f4ec45966'
pinned = File.binread(File.expand_path("../#{spec_path}", __dir__))
abort 'Review and pin the updated gemspec' unless legacy || File.binread(spec_path) == pinned

source = File.binread(version_path)
version = source[/VERSION = '(\d+\.\d+\.\d+(?:\.beta\.[1-9]\d*)?)'/, 1]
template = File.binread(File.expand_path("../#{version_path}", __dir__))
abort 'Unexpected version file' unless version && source == template.sub(/'\d+\.\d+\.\d+'/, "'#{version}'")
expected = ENV.fetch('VERSION').tr('-', '.')
abort 'Unexpected release line' unless expected.empty? || (expected == version && beta == version.include?('.beta.'))

spec = Gem::Specification.load(spec_path)
files = spec.files.reject { |path| File.directory?(path) }
abort 'Missing inputs' unless ([version_path, 'README.md', 'Gemfile'] - files).empty?
files.each { |path| check_file(path) }
abort 'Unexpected existing gem' unless Dir['*.gem'].empty?
file = Gem::Package.build(spec)
gem = Gem::Package.new(file)
gem.verify
abort 'Wrong gem identity' unless gem.spec.name == 'amplitude-experiment' && gem.spec.version.to_s == version && gem.spec.platform == 'ruby'
abort 'Unexpected gem contents' unless gem.contents.sort == files.sort
Dir.mkdir('../package')
File.rename(file, "../package/#{file}")
