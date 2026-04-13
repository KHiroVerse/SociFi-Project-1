import { useSearchProfiles } from '../hooks/useProfile';
import NotFound from '../components/NotFound';
import './SearchPage.css';

type SearchPageProps = {
  query: string;
  onSelectProfile: (publicKey: string) => void;
};

export default function SearchPage({ query, onSelectProfile }: SearchPageProps) {
  const { results, isLoading, hasQuery } = useSearchProfiles(query);

  if (!hasQuery) {
    return (
      <div className="search-page">
        <div className="search-page-header">
          <div>
            <h1>Search</h1>
            <p className="search-page-copy">
              Enter a term in the header input to search saved wallet profiles.
            </p>
          </div>
        </div>
        <div className="search-empty">
          Type a word in the search bar above to view matching profiles.
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="search-page">
        <div className="search-page-header">
          <div>
            <h1>Searching...</h1>
          </div>
          <div className="search-query-pill">Query: {query}</div>
        </div>
        <div className="search-empty">Searching profiles...</div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="search-page">
        <div className="search-page-header">
          <div>
            <h1>Search results</h1>
            <p className="search-page-copy">
              No matching profiles found for "{query}".
            </p>
          </div>
          <div className="search-query-pill">Query: {query}</div>
        </div>
        <NotFound message={`No profiles found matching "${query}". Try a different search term.`} />
      </div>
    );
  }

  return (
    <div className="search-page">
      <div className="search-page-header">
        <div>
          <h1>Search results</h1>
          <p className="search-page-copy">
            Found {results.length} profile{results.length !== 1 ? 's' : ''} matching "{query}".
          </p>
        </div>
        <div className="search-query-pill">Query: {query}</div>
      </div>

      <div className="search-grid">
        {results.map((result) => (
          <button
            key={result.id}
            type="button"
            className="search-card"
            onClick={() => onSelectProfile(result.publicKey)}
          >
            <div className="search-card-type">Profile</div>
            <h2>{result.title}</h2>
            <p className="search-card-subtitle">{result.subtitle}</p>
            <p className="search-card-description">{result.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
