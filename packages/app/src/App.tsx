import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { QueryClientProvider } from '@tanstack/react-query'
import queryClient from 'lib/queryClient';
const App: React.FC = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Auth>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<RelatorioPage />} />
            <Route path="/conta" element={<AccountPage />} />
            <Route path="/usuarios" element={<UsuariosPage />} />
            <Route path="/historico" element={<HistoricoPage />} />
            <Route path="/minha-equipe" element={<MinhaEquipePage />} />
            <Route path="/caixa-de-saida" element={<CaixaDeSaidaPage />} />
            <Route path="/caixa-de-entrada" element={<CaixaDeEntradaPage />} />
            <Route path="/quadro-de-tarefas" element={<QuadroDeTarefasPage />} />
            <Route path="/tarefas/:uid" element={<TarefaPage />} />
            <Route path="/processos/:id" element={<ProcessoPage />} />
            <Route path="/processos" element={<ProcessesPage />} />
          </Route>
          <Route path="/tasks/:uid/docs" element={<TaskDocsPage />} />
        </Routes>
      </Auth>
    </BrowserRouter>
  </QueryClientProvider >
)
export default App
