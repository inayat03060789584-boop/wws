import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./navbar";
import Ottman from "./ottman";
import Sultan from "./Sultan";
import War from "./war";

import OsmanI from "./OSMAN I (OSMAN GHAZI)";
import OrhanI from "./Orhan I (Orhan Ghazi)";
import MuradI from "./MURAD I (MURAD GHAZI)";
import BayezidI from "./SULTAN BAYEZID I (YILDIRIM BAYEZID)";
import MehmedI from "./SULTAN MEHMED I (MEHMED ÇELEBI)";
import MuradII from "./SULTAN MURAD II";
import MehmedII from "./SULTAN MEHMED II (FATIH SULTAN MEHMED)";
import BayezidII from "./Sultan Bayezid II";
import SelimI from "./Sultan Selim I (Yavuz Sultan Selim)";
import SuleimanI from "./Sultan Suleiman I";
import SelimII from "./Sultan Selim II";
import MuradIII from "./Sultan Murad III";
import MehmedIII from "./Sultan Mehmed III";
import AhmedI from "./Ahmad";
import MustafaI from "./Sultan Mustafa I";
import OsmanII from "./Sultan Osman II (Genç Osman)";
import MuradIV from "./Sultan Murad IV";
import IbrahimI from "./Sultan Ibrahim I";
import MehmedIV from "./Sultan Mehmed IV";
import SuleimanII from "./Sultan Suleiman II";
import AhmedII from "./Sultan Ahmed II";
import MustafaII from "./Sultan Mustafa II";
import AhmedIII from "./Sultan Ahmed III";
import MahmudI from "./Sultan Mahmud I";
import OsmanIII from "./Sultan Osman III";
import MustafaIII from "./Sultan Mustafa III";
import AbdulHamidI from "./Sultan Abdul Hamid I";
import SelimIII from "./Sultan Selim III";
import MustafaIV from "./Sultan Mustafa IV";
import MahmudII from "./Sultan Mahmud II";
import AbdulmejidI from "./Sultan Abdulmejid I";
import Abdulaziz from "./Sultan Abdulaziz";
import MuradV from "./Sultan Murad V";
import AbdulHamidII from "./Sultan Abdul Hamid II";
import MehmedV from "./Sultan Mehmed V (Mehmed Reşad)";
import MehmedVI from "./Sultan Mehmed VI";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Ottman />} />
        <Route path="/sultan" element={<Sultan />} />
        <Route path="/war" element={<War />} />

        <Route path="/sultan/osman-i" element={<OsmanI />} />
        <Route path="/sultan/orhan-i" element={<OrhanI />} />
        <Route path="/sultan/murad-i" element={<MuradI />} />
        <Route path="/sultan/bayezid-i" element={<BayezidI />} />
        <Route path="/sultan/mehmed-i" element={<MehmedI />} />
        <Route path="/sultan/murad-ii" element={<MuradII />} />
        <Route path="/sultan/mehmed-ii" element={<MehmedII />} />
        <Route path="/sultan/bayezid-ii" element={<BayezidII />} />
        <Route path="/sultan/selim-i" element={<SelimI />} />
        <Route path="/sultan/suleiman-i" element={<SuleimanI />} />
        <Route path="/sultan/selim-ii" element={<SelimII />} />
        <Route path="/sultan/murad-iii" element={<MuradIII />} />
        <Route path="/sultan/mehmed-iii" element={<MehmedIII />} />
        <Route path="/sultan/ahmed-i" element={<AhmedI />} />
        <Route path="/sultan/mustafa-i" element={<MustafaI />} />
        <Route path="/sultan/osman-ii" element={<OsmanII />} />
        <Route path="/sultan/murad-iv" element={<MuradIV />} />
        <Route path="/sultan/ibrahim-i" element={<IbrahimI />} />
        <Route path="/sultan/mehmed-iv" element={<MehmedIV />} />
        <Route path="/sultan/suleiman-ii" element={<SuleimanII />} />
        <Route path="/sultan/ahmed-ii" element={<AhmedII />} />
        <Route path="/sultan/mustafa-ii" element={<MustafaII />} />
        <Route path="/sultan/ahmed-iii" element={<AhmedIII />} />
        <Route path="/sultan/mahmud-i" element={<MahmudI />} />
        <Route path="/sultan/osman-iii" element={<OsmanIII />} />
        <Route path="/sultan/mustafa-iii" element={<MustafaIII />} />
        <Route path="/sultan/abdul-hamid-i" element={<AbdulHamidI />} />
        <Route path="/sultan/selim-iii" element={<SelimIII />} />
        <Route path="/sultan/mustafa-iv" element={<MustafaIV />} />
        <Route path="/sultan/mahmud-ii" element={<MahmudII />} />
        <Route path="/sultan/abdulmejid-i" element={<AbdulmejidI />} />
        <Route path="/sultan/abdulaziz" element={<Abdulaziz />} />
        <Route path="/sultan/murad-v" element={<MuradV />} />
        <Route path="/sultan/abdul-hamid-ii" element={<AbdulHamidII />} />
        <Route path="/sultan/mehmed-v" element={<MehmedV />} />
        <Route path="/sultan/mehmed-vi" element={<MehmedVI />} />
      </Routes>
    </BrowserRouter>
  );
}
