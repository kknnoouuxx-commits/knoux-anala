import { Play } from "lucide-react";
import React from "react";

interface EntryPoint {
  path: string;
  type: "frontend" | "backend" | "other";
}

interface EntryPointsProps {
  entryPoints: EntryPoint[];
}

const EntryPoints: React.FC<EntryPointsProps> = ({ entryPoints }) => {
  if (!entryPoints || entryPoints.length === 0) {
    return (
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-white">نقاط الدخول</h3>
        <p className="text-gray-400 mt-4">لا توجد نقاط دخول مكتشفة بعد.</p>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-white">نقاط الدخول</h3>
      </div>

      <ul className="space-y-2">
        {entryPoints.map((ep, idx) => (
          <li
            key={idx}
            className="flex items-center justify-between p-3 bg-black/20 rounded-lg"
          >
            <div className="flex items-center gap-3">
              <Play className="text-yellow-400" size={16} />
              <div>
                <div className="text-white text-sm">{ep.path}</div>
                <div className="text-gray-400 text-xs">{ep.type}</div>
              </div>
            </div>
            <button className="text-xs text-yellow-300 border border-yellow-400 px-2 py-1 rounded">
              عرض
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EntryPoints;
