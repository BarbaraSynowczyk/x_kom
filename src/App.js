// import { useState } from "react";
// import Box from "./components/Box";
// import Filter from "./components/Filter";
// import Form from "./components/Form";
// import NewComputer from "./components/NewComputer";
// import 'bootstrap/dist/css/bootstrap.css';

// const data = [
//     {
//       name: "DEEPSEEK AI TR‑7970X_256GB_2TB_2xRTX5090",
//       system: "Brak systemu",
//       processor: " AMD Ryzen™ Threadripper 7970X",
//       graphic: "NVIDIA GeForce RTX 5090 - 2szt.",
//       storage: "256 GB",
//       price: 68771,
//       on_stock: false,
//       comment: "Przedsprzedaż",
//       ranking: 0,
//     },
//     {
//       name: "i5‑12400F_32GB_1TB_RTX4060Ti",
//       system: "Brak systemu",
//       processor: "Intel Core i5-12400F",
//       graphic: "NVIDIA GeForce RTX 4060 Ti",
//       storage: "32 GB",
//       price: 4398,
//       on_stock: true,
//       comment: "Polecany",
//       ranking: 6,
//     },
//     {
//       name: "Ryzen 5 5600_32GB_RX 7700_1TB",
//       system: "Brak systemu",
//       processor: "AMD Ryzen™ 5 5600",
//       graphic: "AMD Radeon™ RX 7700 XT",
//       storage: "32 GB",
//       price: 4268,
//       on_stock: true,
//       comment: "Polecany",
//       ranking: 0,
//     },
//     {
//       name: "Ryzen 7 5700X_32GB_1TB_RX_7700XT",
//       system: "Brak systemu",
//       processor: "AMD Ryzen™ 7 5700X",
//       graphic: "AMD Radeon™ RX 7700 XT",
//       storage: "32 GB",
//       price: 5297,
//       on_stock: true,
//       comment: "Polecany",
//       ranking: 0,
//     },
//     {
//       name: "Ryzen 7600_32GB_1TB_RTX 4070 Super",
//       system: "Brak systemu",
//       processor: "AMD Ryzen™ 5 7600",
//       graphic: "NVIDIA GeForce RTX 4070 Super",
//       storage: "32 GB",
//       price: 6128,
//       on_stock: false,
//       comment: "Wyprzedany",
//       ranking: 4,
//     },
//     {
//       name: "X Intel Core i7_16GB_480GB SSD_WINDOWS10",
//       system: "Windows 10 Professional",
//       processor: "Intel Core i7 4 8 3.80GHz TURBO BOOST",
//       graphic: "Intel HD Graphics 4600",
//       storage: "16 GB",
//       price: 1998,
//       on_stock: true,
//       comment: "Polecany",
//       ranking: 3,
//     },
//   ];

// function App() {
//   // const data = [
//   //   {
//   //     name: "DEEPSEEK AI TR‑7970X_256GB_2TB_2xRTX5090",
//   //     system: "Brak systemu",
//   //     processor: " AMD Ryzen™ Threadripper 7970X",
//   //     graphic: "NVIDIA GeForce RTX 5090 - 2szt.",
//   //     storage: "256 GB",
//   //     price: 68771,
//   //     on_stock: false,
//   //     comment: "Przedsprzedaż",
//   //     ranking: 0,
//   //   },
//   //   {
//   //     name: "i5‑12400F_32GB_1TB_RTX4060Ti",
//   //     system: "Brak systemu",
//   //     processor: "Intel Core i5-12400F",
//   //     graphic: "NVIDIA GeForce RTX 4060 Ti",
//   //     storage: "32 GB",
//   //     price: 4398,
//   //     on_stock: true,
//   //     comment: "Polecany",
//   //     ranking: 6,
//   //   },
//   //   {
//   //     name: "Ryzen 5 5600_32GB_RX 7700_1TB",
//   //     system: "Brak systemu",
//   //     processor: "AMD Ryzen™ 5 5600",
//   //     graphic: "AMD Radeon™ RX 7700 XT",
//   //     storage: "32 GB",
//   //     price: 4268,
//   //     on_stock: true,
//   //     comment: "Polecany",
//   //     ranking: 0,
//   //   },
//   //   {
//   //     name: "Ryzen 7 5700X_32GB_1TB_RX_7700XT",
//   //     system: "Brak systemu",
//   //     processor: "AMD Ryzen™ 7 5700X",
//   //     graphic: "AMD Radeon™ RX 7700 XT",
//   //     storage: "32 GB",
//   //     price: 5297,
//   //     on_stock: true,
//   //     comment: "Polecany",
//   //     ranking: 0,
//   //   },
//   //   {
//   //     name: "Ryzen 7600_32GB_1TB_RTX 4070 Super",
//   //     system: "Brak systemu",
//   //     processor: "AMD Ryzen™ 5 7600",
//   //     graphic: "NVIDIA GeForce RTX 4070 Super",
//   //     storage: "32 GB",
//   //     price: 6128,
//   //     on_stock: false,
//   //     comment: "Wyprzedany",
//   //     ranking: 4,
//   //   },
//   //   {
//   //     name: "X Intel Core i7_16GB_480GB SSD_WINDOWS10",
//   //     system: "Windows 10 Professional",
//   //     processor: "Intel Core i7 4 8 3.80GHz TURBO BOOST",
//   //     graphic: "Intel HD Graphics 4600",
//   //     storage: "16 GB",
//   //     price: 1998,
//   //     on_stock: true,
//   //     comment: "Polecany",
//   //     ranking: 3,
//   //   },
//   // ];
//   const [computers, setComputers] = useState(data);

//   // const addComputerHandler = (computer) => {
//   //   setComputers
//   // }

//   return (
//     <div>
//       <Filter items={data}/>
//       {<Form/> }
//       {/* <NewComputer onAddComputer={(computer) => setComputers((prevComputers) => {return [computer, ...prevComputers]})}/> */}
//       <Box items={data} />

//     </div>
//   );
// }

// export default App;

import { useState } from "react";
import Box from "./components/Box";
import Filter from "./components/Filter";
import Form from "./components/Form";
import "bootstrap/dist/css/bootstrap.css";

const initialData = [
  {
    name: "DEEPSEEK AI TR‑7970X_256GB_2TB_2xRTX5090",
    system: "Brak systemu",
    processor: " AMD Ryzen™ Threadripper 7970X",
    graphic: "NVIDIA GeForce RTX 5090 - 2szt.",
    storage: "256 GB",
    price: 68771,
    on_stock: false,
    comment: "Przedsprzedaż",
    picture: `/data/DEEPSEEK AI TR‑7970X_256GB_2TB_2xRTX5090.jpg`,
    ranking: 0,
  },
  {
    name: "i5‑12400F_32GB_1TB_RTX4060Ti",
    system: "Brak systemu",
    processor: "Intel Core i5-12400F",
    graphic: "NVIDIA GeForce RTX 4060 Ti",
    storage: "32 GB",
    price: 4398,
    on_stock: true,
    comment: "Polecany",
    picture: `/data/i5‑12400F_32GB_1TB_RTX4060Ti.jpg`,
    ranking: 6,
  },
  {
    name: "Ryzen 5 5600_32GB_RX 7700_1TB",
    system: "Brak systemu",
    processor: "AMD Ryzen™ 5 5600",
    graphic: "AMD Radeon™ RX 7700 XT",
    storage: "32 GB",
    price: 4268,
    on_stock: true,
    comment: "Polecany",
    picture: `/data/Ryzen 5 5600_32GB_RX 7700_1TB.jpg`,
    ranking: 0,
  },
  {
    name: "Ryzen 7 5700X_32GB_1TB_RX_7700XT",
    system: "Brak systemu",
    processor: "AMD Ryzen™ 7 5700X",
    graphic: "AMD Radeon™ RX 7700 XT",
    storage: "32 GB",
    price: 5297,
    on_stock: true,
    comment: "Polecany",
    picture: `/data/Ryzen 7 5700X_32GB_1TB_RX_7700XT.jpg`,
    ranking: 0,
  },
  {
    name: "Ryzen 7600_32GB_1TB_RTX 4070 Super",
    system: "Brak systemu",
    processor: "AMD Ryzen™ 5 7600",
    graphic: "NVIDIA GeForce RTX 4070 Super",
    storage: "32 GB",
    price: 6128,
    on_stock: false,
    comment: "Wyprzedany",
    picture: `/data/Ryzen 7600_32GB_1TB_RTX 4070 Super.jpg`,
    ranking: 4,
  },
  {
    name: "X Intel Core i7_16GB_480GB SSD_WINDOWS10",
    system: "Windows 10 Professional",
    processor: "Intel Core i7 4 8 3.80GHz TURBO BOOST",
    graphic: "Intel HD Graphics 4600",
    storage: "16 GB",
    price: 1998,
    on_stock: true,
    comment: "Polecany",
    picture: `/data/X Intel Core i7_16GB_480GB SSD_WINDOWS10.jpg`,
    ranking: 3,
  },
];

function App() {
  const [computers, setComputers] = useState(initialData);
  const [filteredComputers, setFilteredComputers] = useState(initialData);

  const addComputerHandler = (newComputer) => {
    setComputers((prev) => [newComputer, ...prev]);
    setFilteredComputers((prev) => [newComputer, ...prev]);
  };

  const filterHandler = (filters) => {
    let filtered = [...computers];

    if (filters.minPrice)
      filtered = filtered.filter((c) => c.price >= filters.minPrice);
    if (filters.maxPrice)
      filtered = filtered.filter((c) => c.price <= filters.maxPrice);
    if (filters.memory)
      filtered = filtered.filter((c) => c.storage === filters.memory);
    if (filters.hideUnavailable)
      filtered = filtered.filter((c) => c.on_stock === true);

    setFilteredComputers(filtered);
  };

  return (
    <div>
      <Filter onFilter={filterHandler} items={computers} />
      <Form onAddComputer={addComputerHandler} />
      <Box items={filteredComputers} />
    </div>
  );
}

export default App;
