require 'simplecov'
require 'amplitude'
require 'amplitude-experiment'
require 'webmock/rspec'
require 'socket'
require 'timeout'

SimpleCov.start do
  add_filter '/spec/'
  add_filter '/vendor/'
end
WebMock.allow_net_connect!

# Specs for a server that accepts connections but never answers.
module HungServerHelper
  # Yields the URL of a local server that accepts TCP connections and never sends a response.
  def with_hung_server
    server = TCPServer.new('127.0.0.1', 0)
    connections = []
    acceptor = Thread.new { loop { connections << server.accept } }
    yield "http://127.0.0.1:#{server.addr[1]}"
  ensure
    acceptor&.kill
    connections&.each(&:close)
    server&.close
  end
end

RSpec.configure do |config|
  config.include HungServerHelper
end
