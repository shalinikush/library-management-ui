export default function SearchBar({ setSearchTerm }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Search by title"
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}
