import React from 'react';

export default function Lists({ alldata }) {
  if (alldata.length === 0) return <p>No books found.</p>;

  return (
    <div className="table-responsive">
      <table className="table table-striped align-middle">
        <thead>
          <tr><th scope="col">#</th><th scope="col">Title</th><th scope="col">Author</th></tr>
        </thead>
        <tbody>
          {alldata.map(({ id, title, author }) => (
            <tr key={id}><td>{id}</td><td>{title}</td><td>{author}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
