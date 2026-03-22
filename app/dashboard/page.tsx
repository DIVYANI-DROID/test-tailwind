"use client";
import { FC, useEffect, useState } from "react";
import { ChatAPI, FileAPI } from "../../lib/api";
import { Button } from "../../components/ui/Button";
import { HistoryItem } from "../../types";

const Dashboard: FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [query, setQuery] = useState<string>("");
  const [response, setResponse] = useState<string>("");

  useEffect((): void => {
    ChatAPI.history().then((res) => setHistory(res.data));
  }, []);

  const handleQuery = async (): Promise<void> => {
    const res = await ChatAPI.query(query);
    setResponse(res.data.answer);
  };

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ): Promise<void> => {
    if (!e.target.files) return;
    const file: File = e.target.files[0];
    await FileAPI.upload(file);
  };

  return (
    <div className="flex h-screen">
      <div className="w-1/4 bg-gray-100 p-4">
        <h2 className="font-semibold mb-4">Previous Queries</h2>
        {history.map((item) => (
          <div key={item.id} className="mb-2 text-sm">
            {item.query}
          </div>
        ))}
      </div>

      <div className="flex-1 p-6">
        <h1 className="text-2xl font-semibold mb-4">Legal Assistant</h1>

        <input type="file" onChange={handleUpload} />

        <textarea
          className="border w-full mt-4 p-3 rounded-xl"
          placeholder="Ask a legal question..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <Button onClick={handleQuery} className="mt-3">
          Submit
        </Button>

        {response && (
          <div className="mt-6 p-4 bg-gray-50 rounded-xl">
            <h3 className="font-medium">Answer</h3>
            <p className="text-sm mt-2">{response}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;