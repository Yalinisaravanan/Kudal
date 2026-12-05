import { Navigate, Route, Routes } from "react-router-dom";
import { Shell } from "./components/Shell";
import { Album, PersonAlbum } from "./pages/Album";
import { Capture } from "./pages/Capture";
import { WeddingHome } from "./pages/Home";
import { Landing } from "./pages/Landing";
import { GiftDetail, Registry } from "./pages/Registry";
import { wedding } from "./seed";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path={`/w/${wedding.slug}`} element={<Shell />}>
        <Route index element={<WeddingHome />} />
        <Route path="registry" element={<Registry />} />
        <Route path="registry/:giftId" element={<GiftDetail />} />
        <Route path="capture" element={<Capture />} />
        <Route path="album" element={<Album />} />
        <Route path="album/person/:personId" element={<PersonAlbum />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
