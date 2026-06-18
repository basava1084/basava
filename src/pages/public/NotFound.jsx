import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/UI';
import { Activity, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col justify-center items-center p-6 text-center space-y-6">
      <div className="bg-red-50 p-4 rounded-3xl animate-bounce">
        <Activity className="w-12 h-12 text-rose-500" />
      </div>
      <div className="space-y-2">
        <h1 className="text-6xl font-black text-slate-800 tracking-tight">404</h1>
        <h3 className="text-lg font-bold text-slate-700">Medical Record/Page Not Found</h3>
        <p className="text-xs text-slate-400 font-semibold max-w-sm leading-relaxed">
          The requested care portal, caregiver profile, or dashboard path does not exist in our diagnostic database.
        </p>
      </div>
      <div>
        <Link to="/">
          <Button className="gap-2 text-xs">
            <Home className="w-4 h-4" /> Return to Website Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
