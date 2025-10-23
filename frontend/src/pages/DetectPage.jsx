import React from 'react';
import Navigation from '../components/Navigation';
import CreatePost from '../components/CreatePost';
import ARScanner from '../components/ARScanner';
import axios from 'axios';

export default function DetectPage() {
  const [mode, setMode] = React.useState('upload');
  const [file, setFile] = React.useState(null);
  const [result, setResult] = React.useState(null);
  const [showCreate, setShowCreate] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const identify = async () => {
    if (!file) return;
    setLoading(true);
    setResult(null);
    try {
      const data = new FormData();
      data.append('image', file);
      const token = localStorage.getItem('token');
      const res = await axios.post('/api/identify', data, { headers: { Authorization: `Bearer ${token}` } });
      setResult(res.data);
    } catch (e) {
      setResult({ success: false, error: 'Identify failed' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <Navigation />
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-2xl font-bold text-green-800 mb-4">Plant Detection</h1>
        <div className="bg-white rounded-xl shadow p-4 space-y-3">
          <div className="flex items-center justify-between">
            <button onClick={()=> window.history.back()} className="px-3 py-2 rounded-lg border text-sm">← Back</button>
          </div>
          <div className="flex gap-2">
            <button onClick={()=>setMode('camera')} className={`px-3 py-2 rounded ${mode==='camera'?'bg-green-600 text-white':'border'}`}>Use Camera</button>
            <button onClick={()=>setMode('upload')} className={`px-3 py-2 rounded ${mode==='upload'?'bg-green-600 text-white':'border'}`}>Upload Image</button>
          </div>
          {mode==='camera' ? (
            <ARScanner onCapture={(blob)=> setFile(new File([blob], 'capture.jpg', { type: 'image/jpeg' }))} />
          ) : (
            <input type="file" accept="image/*" onChange={(e)=> setFile(e.target.files?.[0] || null)} />
          )}
          <div>
            <button onClick={identify} disabled={!file || loading} className="px-4 py-2 rounded bg-green-600 text-white disabled:opacity-50">{loading?'Identifying...':'Identify'}</button>
          </div>
          {result && (
            <pre className="bg-gray-50 p-3 rounded text-sm overflow-auto">{JSON.stringify(result, null, 2)}</pre>
          )}
          <div className="pt-2">
            <button onClick={()=> setShowCreate(true)} className="px-4 py-2 rounded border">📸 Share Plant Discovery</button>
          </div>
        </div>
      </div>
      {showCreate && (
        <CreatePost onClose={()=>setShowCreate(false)} onPostCreated={()=>setShowCreate(false)} />
      )}
    </div>
  );
}


