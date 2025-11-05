import { useState } from "react";

export default function ContadorSimples() {
const [count, setCount] = useState(0);
const [incremento, setIncremento] = useState(1);


function somar() {
setCount(count + Number(incremento));
}


function zerar() {
setCount(0);
}


return (
<div className="min-h-screen flex items-center justify-center bg-gray-50">
<div className="bg-white p-6 rounded-2xl shadow-md text-center w-80">
<h1 className="text-2xl font-semibold mb-4">Contador Personalizável</h1>


<div className="text-4xl font-bold mb-4">{count}</div>


<div className="mb-4">
<label className="block text-sm font-medium text-gray-700 mb-1">
Incremento:
</label>
<input
type="number"
value={incremento}
onChange={(e) => setIncremento(e.target.value)}
className="w-full border rounded-md px-2 py-1 text-center"
/>
</div>


<div className="flex justify-center gap-3">
<button
onClick={somar}
className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
>
Somar
</button>


<button
onClick={zerar}
className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
>
Zerar
</button>
</div>
</div>
</div>
);
}