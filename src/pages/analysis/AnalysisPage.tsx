import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import EntryPoints from '@/components/analysis/EntryPoints';
import FileAnalyzer from '@/components/analysis/FileAnalyzer';
import LanguageChart from '@/components/analysis/LanguageChart';
import FolderTree from '@/components/analysis/FolderTree';
import * as analysisService from '@/services/analysisService';

const AnalysisPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const [structure, setStructure] = useState<any>(null);
  const [heatmap, setHeatmap] = useState<any>(null);
  const [languages, setLanguages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      if (!projectId) return;
      setLoading(true);
      try {
        const s = await analysisService.fetchStructure(projectId);
        const h = await analysisService.fetchHeatmap(projectId);
        const d = await analysisService.fetchDependencies(projectId);
        if (!mounted) return;
        setStructure(s);
        setHeatmap(h);
        setLanguages(d?.languages || []);
      } catch (err: any) {
        setError(err?.message || 'فشل في جلب بيانات التحليل');
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => { mounted = false; };
  }, [projectId]);

  if (loading) return <div className="p-6 text-gray-300">جاري تحميل التحليل...</div>;
  if (error) return <div className="p-6 text-red-400">{error}</div>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <EntryPoints entryPoints={structure?.entryPoints || []} />
          <FolderTree structure={structure?.tree || { name: '/', path: '/', type: 'folder', children: [] }} />
          <FileAnalyzer files={heatmap?.files || []} />
        </div>

        <aside className="space-y-6">
          <LanguageChart languages={languages} />
        </aside>
      </div>
    </div>
  );
};

export default AnalysisPage;
