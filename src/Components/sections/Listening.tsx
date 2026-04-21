import { SectionWrapper } from '../ui/SectionWrapper'
import { useListening } from '../../hooks/useListening'

export function Listening() {
  const { data, loading, error } = useListening()

  return (
    <SectionWrapper id="listening" className="bg-neutral-950">
      <div className="max-w-md w-full px-6">
        <h2 className="text-4xl font-bold text-white mb-10">Listening</h2>

        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className={`w-2 h-2 rounded-full ${data?.is_playing ? 'bg-green-500 animate-pulse' : 'bg-neutral-600'}`} />
            <span className="text-xs uppercase tracking-wider text-neutral-400">
              {data?.is_playing ? 'Now Playing' : 'Recently Played'}
            </span>
          </div>

          {loading && <div className="text-neutral-500 text-sm">Loading…</div>}
          {error && <div className="text-red-400 text-sm">{error}</div>}

          {data && !loading && !error && (
            <a href={data.url} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 group">
              {data.album_art && (
                <img src={data.album_art} alt={data.album}
                  className="w-20 h-20 rounded-lg shadow-lg group-hover:scale-105 transition-transform" />
              )}
              <div className="flex-1 min-w-0">
                <div className="font-semibold truncate group-hover:text-green-400 transition-colors">
                  {data.track}
                </div>
                <div className="text-sm text-neutral-400 truncate">{data.artist}</div>
                <div className="text-xs text-neutral-500 truncate mt-1">{data.album}</div>
              </div>
            </a>
          )}
        </div>
      </div>
    </SectionWrapper>
  )
}