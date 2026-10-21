import React, { useState } from 'react';
import { CATEGORIES } from '../data/categories';
import { PlusCircle, CheckCircle2, Send, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export const SubmitEventPage = () => {
  const [formData, setFormData] = useState({
    title: '',
    category: 'shows',
    dateLabel: '',
    time: '',
    location: '',
    address: '',
    price: '',
    ticketUrl: '',
    description: '',
    producerEmail: '',
    producerPhone: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-[#FAF7F2] min-h-screen py-10 text-stone-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Link
          to="/agenda"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-[#0C5C32] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para a agenda</span>
        </Link>

        {/* Header */}
        <div className="border-b border-[#ECE3D5] pb-5">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 bg-[#0C5C32] rounded-full" />
            <span className="text-xs font-bold text-[#0C5C32] uppercase tracking-widest">
              Submissão Gratuita de Eventos
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-950 tracking-tight leading-tight">
            Divulgue seu evento no Portal
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Envie sua programação para a curadoria da Agência Respira Comunicação. Após aprovação, seu evento entra na agenda oficial de Santa Cruz do Sul.
          </p>
        </div>

        {submitted ? (
          <div className="p-10 rounded-3xl bg-[#FBFBFA] border border-slate-200 text-center space-y-4 shadow-sm">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-[#0D6838] flex items-center justify-center mx-auto border border-emerald-200">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              Evento Recebido com Sucesso!
            </h2>
            <p className="text-sm text-slate-600 max-w-lg mx-auto">
              Nossa equipe da Agência Respira revisará os dados em até 24 horas úteis para publicação na agenda oficial.
            </p>
            <div className="pt-4 flex justify-center gap-3">
              <button
                onClick={() => setSubmitted(false)}
                className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors"
              >
                Cadastrar Outro Evento
              </button>
              <Link
                to="/agenda"
                className="px-5 py-2.5 rounded-xl bg-[#0D6838] text-white text-xs font-bold hover:bg-[#074825] transition-colors shadow-xs"
              >
                Ir para a Agenda
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-8 sm:p-10 rounded-3xl bg-white border border-[#ECE3D5] space-y-6 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">Nome Oficial do Evento *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Noite Alemã com Bailão & Chopp Artesanal"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-[#ECE3D5] text-stone-900 text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#0C5C32] focus:border-[#0C5C32]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Categoria *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#0D6838] focus:border-[#0D6838]"
                >
                  {CATEGORIES.filter(c => c.id !== 'todos').map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Data do Evento *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Sábado, 14 de Novembro de 2026"
                  value={formData.dateLabel}
                  onChange={(e) => setFormData({ ...formData, dateLabel: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#0D6838] focus:border-[#0D6838]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Horário de Início</label>
                <input
                  type="text"
                  placeholder="Ex: A partir das 19h30"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#0D6838] focus:border-[#0D6838]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Valor do Ingresso / Entrada</label>
                <input
                  type="text"
                  placeholder="Ex: Gratuito ou R$ 30,00 antecipado"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#0D6838] focus:border-[#0D6838]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Local do Evento *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Heilige Pocket Pub ou Parque da Oktoberfest"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#0D6838] focus:border-[#0D6838]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Endereço Completo</label>
                <input
                  type="text"
                  placeholder="Ex: Rua Borges de Medeiros, 420 - Centro"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#0D6838] focus:border-[#0D6838]"
                />
              </div>

              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Link Oficial para Ingressos ou Mais Informações</label>
                <input
                  type="url"
                  placeholder="Ex: https://sympla.com.br/evento ou instagram.com/seuevento"
                  value={formData.ticketUrl}
                  onChange={(e) => setFormData({ ...formData, ticketUrl: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#0D6838] focus:border-[#0D6838]"
                />
              </div>

              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Descrição e Programação Completa *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Descreva as atrações, horários, classificação indicativa e diferenciais do seu evento..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#0D6838] focus:border-[#0D6838]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">E-mail do Produtor / Contato *</label>
                <input
                  type="email"
                  required
                  placeholder="contato@produtora.com.br"
                  value={formData.producerEmail}
                  onChange={(e) => setFormData({ ...formData, producerEmail: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#0D6838] focus:border-[#0D6838]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">WhatsApp / Telefone para Confirmação *</label>
                <input
                  type="tel"
                  required
                  placeholder="(51) 99999-9999"
                  value={formData.producerPhone}
                  onChange={(e) => setFormData({ ...formData, producerPhone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#0D6838] focus:border-[#0D6838]"
                />
              </div>
            </div>

            <div className="pt-4 flex items-center justify-end">
              <button
                type="submit"
                className="px-8 py-3 rounded-xl bg-[#0D6838] hover:bg-[#074825] text-white text-xs sm:text-sm font-bold tracking-wide transition-all shadow-sm hover:shadow flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Enviar Evento para Moderação</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
