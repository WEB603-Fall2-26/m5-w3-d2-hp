import React from 'react';
import Lists from './Lists';
import { requestPosts } from './api';

export default class App extends React.Component {
  state = { loading: false, alldata: null, error: '' };

  getLists = async () => {
    this.setState({ loading: true, error: '' });
    try {
      const alldata = await requestPosts();
      this.setState({ alldata });
    } catch {
      this.setState({ error: 'Could not load the book list. Check that JSON Server is running and try again.' });
    } finally {
      this.setState({ loading: false });
    }
  };

  render() {
    const { loading, alldata, error } = this.state;
    return (
      <main className="container py-4" style={{ maxWidth: '54rem' }}>
        <h1>Book List</h1>
        <div className="d-flex gap-2 my-3">
          <button type="button" className="btn btn-primary" onClick={this.getLists} disabled={loading}>Get Lists</button>
        </div>
        {error && <p className="alert alert-danger" role="alert">{error}</p>}
        {loading ? <p role="status">Loading books…</p> : alldata && <Lists alldata={alldata} />}
      </main>
    );
  }
}
