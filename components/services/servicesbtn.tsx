import React, { useState } from 'react';
import axios from 'axios';

const UrlScanner = () => {
  const [url, setUrl] = useState('');
  const [directoryFile, setDirectoryFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [urlResult, setUrlResult] = useState(null);
  const [dirResult, setDirResult] = useState(null);
  const [error, setError] = useState('');

  const handleUrlSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setUrlResult(null);
    try {
      const response = await axios.post('http://localhost:5000/api/scan-url', { url });
      setUrlResult(response.data);
    } catch (err) {
      setError('There was an error processing the URL request.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setDirectoryFile(e.target.files[0]);
    }
  };

  const handleDirectorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!directoryFile) {
      setError('No file selected.');
      return;
    }

    setLoading(true);
    setError('');
    setDirResult(null);
    const formData = new FormData();
    formData.append('file', directoryFile);

    try {
      const response = await axios.post('http://localhost:5000/api/process_directory', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setDirResult(response.data);
    } catch (err) {
      setError('There was an error processing the directory request.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>URL Scanner</h2>
      <form onSubmit={handleUrlSubmit}>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter URL to scan"
          className="border p-2 rounded"
        />
        <button type="submit" className="btn btn-primary">
          {loading ? 'Scanning...' : 'Scan URL'}
        </button>
      </form>
      {error && <div className="error">{error}</div>}
      {urlResult && (
        <div className="result">
          <h3>Scan Result:</h3>
          <pre>{JSON.stringify(urlResult, null, 2)}</pre>
        </div>
      )}

      <h2>Directory Processor</h2>
      <form onSubmit={handleDirectorySubmit}>
        <input
          type="file"
          onChange={handleFileChange}
          className="border p-2 rounded"
        />
        <button type="submit" className="btn btn-primary">
          {loading ? 'Processing...' : 'Process Directory'}
        </button>
      </form>
      {error && <div className="error">{error}</div>}
      {dirResult && (
        <div className="result">
          <h3>Directory Content:</h3>
          <pre>{JSON.stringify(dirResult, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default UrlScanner;
