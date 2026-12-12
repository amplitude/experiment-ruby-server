require 'logger'

module AmplitudeExperiment
  describe LocalEvaluationFetcher do
    let(:logger) { Logger.new(nil) }

    describe 'read timeout' do
      before { stub_const('AmplitudeExperiment::LocalEvaluationFetcher::FLAG_CONFIG_TIMEOUT_MILLIS', 200) }

      %i[fetch_v1 fetch_v2 fetch].each do |method|
        it "#{method} gives up after FLAG_CONFIG_TIMEOUT_MILLIS when the server does not answer" do
          with_hung_server do |server_url|
            fetcher = LocalEvaluationFetcher.new("hung-server-#{method}", logger, server_url)
            expect { Timeout.timeout(5) { fetcher.public_send(method) } }.to raise_error(Net::ReadTimeout)
          end
        end
      end
    end
  end
end
