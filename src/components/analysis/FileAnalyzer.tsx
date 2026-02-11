import React from "react";

interface FileInfo {
  path: string;
  lines: number;
  complexity: number;
  todos?: number;
  fixmes?: number;
  heat?: number;
  status?: string;
}

interface FileAnalyzerProps {
  files: FileInfo[];
}

const FileAnalyzer: React.FC<FileAnalyzerProps> = ({ files }) => {
  if (!files || files.length === 0) {
    return (
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-white">تحليل الملفات</h3>
        <p className="text-gray-400 mt-4">لا توجد ملفات لتحليلها.</p>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-bold text-white mb-4">أخطر الملفات</h3>
      <div className="space-y-2">
        {files.slice(0, 10).map((f, i) => (
          <div
            key={i}
            className="p-3 bg-black/20 rounded-lg flex items-center justify-between"
          >
            <div>
              <div className="text-white text-sm">{f.path}</div>
              <div className="text-gray-400 text-xs">
                {f.lines} سطر — تعقيد: {f.complexity}
              </div>
            </div>
            <div className="text-right">
              <div className="text-yellow-400 font-semibold">
                {f.heat ?? "--"}°
              </div>
              <div className="text-gray-400 text-xs">{f.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FileAnalyzer;
