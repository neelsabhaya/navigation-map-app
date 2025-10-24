'use client';
import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import Link from 'next/link';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';

export default function TestFirebase() {
  const [status, setStatus] = useState('Testing Firebase...');
  const [results, setResults] = useState([]);
  const [testDocId, setTestDocId] = useState(null);

  useEffect(() => {
    testFirebase();
  }, []);

  const testFirebase = async () => {
    try {
      setStatus('🔄 Connecting to Firebase...');

      // Test 1: Add document
      setStatus('📝 Adding test document...');
      const docRef = await addDoc(collection(db, 'test'), {
        message: 'Hello Firebase!',
        timestamp: new Date(),
        testData: true
      });
      const docId = docRef.id;
      setTestDocId(docId);
      setResults(prev => [...prev, `✅ Document created with ID: ${docId}`]);

      // Test 2: Read documents
      setStatus('📖 Reading documents...');
      const querySnapshot = await getDocs(collection(db, 'test'));
      setResults(prev => [...prev, `✅ Found ${querySnapshot.size} document(s)`]);

      querySnapshot.forEach((doc) => {
        setResults(prev => [...prev, `  - ${doc.id}: ${JSON.stringify(doc.data())}`]);
      });

      setStatus('✅ Firebase Connected Successfully!');
    } catch (error) {
      setStatus('❌ Firebase Connection Failed!');
      setResults(prev => [...prev, `Error: ${error.message}`]);
      console.error('Firebase error:', error);
    }
  };

  const cleanupTest = async () => {
    if (testDocId) {
      try {
        await deleteDoc(doc(db, 'test', testDocId));
        setResults(prev => [...prev, `✅ Test document cleaned up`]);
      } catch (error) {
        console.error('Cleanup error:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">
          🔥 Firebase Connection Test
        </h1>
        <p className="text-gray-600 mb-6">
          Testing your Firebase Firestore database connection
        </p>

        {/* Status */}
        <div className={`p-4 rounded-lg mb-6 text-lg font-semibold ${
          status.includes('Failed') 
            ? 'bg-red-100 text-red-700' 
            : status.includes('Successfully')
            ? 'bg-green-100 text-green-700'
            : 'bg-blue-100 text-blue-700'
        }`}>
          {status}
        </div>

        {/* Results */}
        <div className="bg-gray-50 rounded-lg p-6 mb-6 max-h-64 overflow-y-auto">
          <h2 className="font-bold text-lg mb-3 text-gray-800">Test Results:</h2>
          {results.length === 0 ? (
            <p className="text-gray-500">Running tests...</p>
          ) : (
            <ul className="space-y-2">
              {results.map((result, idx) => (
                <li key={idx} className="text-sm text-gray-700 font-mono">
                  {result}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={testFirebase}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Run Test Again
          </button>
          <button
            onClick={cleanupTest}
            className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Cleanup Test Data
          </button>
          <Link
            href="/"
            className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition"
          >
            Back to Home
          </Link>
        </div>

        {/* Info */}
        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-bold text-blue-900 mb-2">What this tests:</h3>
          <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
            <li>Firebase app initialization</li>
            <li>Firestore database connection</li>
            <li>Adding documents to Firestore</li>
            <li>Reading documents from Firestore</li>
            <li>Environment variables loaded correctly</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
