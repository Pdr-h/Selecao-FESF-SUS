"use client";

import { useEffect, useState } from "react";

interface Produto {
  id: number;
  nome: string;
  descricao: string;
}

export default function Home() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    const buscarProdutos = async () => {
      try {
        const resposta = await fetch("http://localhost:8000/api/produtos");
        
        if (!resposta.ok) throw new Error("Falha ao buscar dados");
        
        const dados = await resposta.json();
        setProdutos(dados);
      } catch (error) {
        setErro("Conexão recusada. O servidor do FastAPI está online?");
        console.error(error);
      } finally {
        setCarregando(false);
      }
    };

    buscarProdutos();
  }, []);

  return (
    <main className="min-h-screen bg-[#0d1117] text-slate-300 p-8 font-sans selection:bg-purple-500/30">
      <div className="max-w-3xl mx-auto mt-10">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500 mb-3 drop-shadow-sm">
            Produtos no Estoque
          </h1> 
          <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-blue-600 mx-auto rounded-full opacity-80"></div>
        </header>

        {carregando && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-purple-500"></div>
          </div>
        )}
        
        {erro && (
          <div className="bg-red-950/40 border border-red-500/50 text-red-400 px-6 py-4 rounded-lg backdrop-blur-sm shadow-lg">
            <span className="font-mono text-sm">⚠️ {erro}</span>
          </div>
        )}

        {!carregando && !erro && (
          <div className="grid gap-6">
            {produtos.map((produto) => (
              <div 
                key={produto.id} 
                className="group relative bg-[#161b22] p-6 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-slate-800 group-hover:bg-purple-500 transition-colors duration-300"></div>
                <div className="pl-4">
                  <div className="flex justify-between items-center mb-2">
                    <h2 className="text-xl font-bold text-slate-100 group-hover:text-purple-300 transition-colors">
                      {produto.nome}
                    </h2>
                    <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">
                      ID:{produto.id.toString().padStart(3, '0')}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {produto.descricao}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}