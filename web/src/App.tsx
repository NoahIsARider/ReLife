import { Navigate, Route, Routes } from 'react-router-dom';
import Landing from '@/showcase/Landing';
import Workbench from '@/workbench/Workbench';
import Overview from '@/workbench/Overview';
import Vault from '@/workbench/Vault';
import Wills from '@/workbench/Wills';
import Circle from '@/workbench/Circle';
import Settings from '@/workbench/Settings';

export default function App() {
  return (
    <>
      <div className="aurora" aria-hidden />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/app" element={<Workbench />}>
          <Route index element={<Overview />} />
          <Route path="vault" element={<Vault />} />
          <Route path="wills" element={<Wills />} />
          <Route path="circle" element={<Circle />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
