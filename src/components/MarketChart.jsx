import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCrypto } from "../context/CryptoContext";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import Spinner from "./Spinner";

const MarketChart = () => {
  const { currency } = useCrypto();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const fetchMarket = async () => {
      setLoading(true);
      setError(null);
      try {
        // Single request: fetch top 10 markets with sparkline to avoid many per-coin calls
        const res = await axios.get(`https://api.coingecko.com/api/v3/coins/markets`, {
          params: {
            vs_currency: currency || "usd",
            order: "market_cap_desc",
            per_page: 10,
            page: 1,
            sparkline: true,
            price_change_percentage: "24h",
          },
        });

        // sparkline_in_7d.price contains many points (7d). We'll take last 24 points as 24h approximation.
        const prepared = (res.data || []).map((coin) => {
          const raw = coin.sparkline_in_7d?.price || [];
          const slice = raw.length > 24 ? raw.slice(-24) : raw;
          const points = slice.map((p, i) => ({ time: i, price: p }));
          return {
            id: coin.id,
            name: coin.name,
            symbol: coin.symbol,
            image: coin.image,
            current_price: coin.current_price,
            data: points,
          };
        });

        if (mounted) setData(prepared);
      } catch (err) {
        console.error("MarketChart fetch error:", err);
        // Interpret common HTTP errors
        if (err.response && err.response.status === 429) {
          setError("Rate limit exceeded (429). Please wait a moment and retry.");
        } else if (err.response && err.response.status === 401) {
          setError("Unauthorized (401). The API refused the request.");
        } else {
          setError("Failed to load market data.");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchMarket();
    return () => {
      mounted = false;
    };
  }, [currency]);

  if (loading) {
    return (
      <div className="mt-8 card p-4">
        <Spinner message="Loading market sparklines…" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-8 card p-4">
        <h2 className="text-xl font-semibold mb-2">Top 10 — 24h sparklines</h2>
        <div className="text-sm text-rose-600">{error}</div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold mb-4">Top 10 — 24h sparklines</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((c) => (
          <div key={c.id} className="card p-4 border-l-4 border-brand-500">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                {c.image && <img src={c.image} alt={c.name} className="w-8 h-8 object-contain rounded-full" />}
                <div>
                  <div className="text-sm font-medium">{c.name}</div>
                  <div className="text-xs text-slate-500">{c.symbol?.toUpperCase()}</div>
                </div>
              </div>
              <div className="text-sm font-semibold">{c.current_price?.toLocaleString()}</div>
            </div>

            <div style={{ height: 100 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={c.data}>
                  <XAxis dataKey="time" hide />
                  <YAxis hide domain={["dataMin", "dataMax"]} />
                  <Tooltip formatter={(value) => value?.toLocaleString()} labelFormatter={() => ""} />
                  <Line type="monotone" dataKey="price" stroke="#3a9b9f" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketChart;