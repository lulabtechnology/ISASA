'use client';

import { FormEvent, useMemo, useRef, useState } from 'react';
import { getWhatsAppUrl, services, site } from '@/lib/site';

type FormState = {
  nombre: string;
  empresa: string;
  telefono: string;
  correo: string;
  servicio: string;
  mensaje: string;
};

const initialState: FormState = {
  nombre: '',
  empresa: '',
  telefono: '',
  correo: '',
  servicio: '',
  mensaje: ''
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const composedMessage = useMemo(() => {
    return [
      'Solicitud desde la web de ISASA Panamá',
      `Nombre: ${form.nombre || '-'}`,
      `Empresa: ${form.empresa || '-'}`,
      `Teléfono: ${form.telefono || '-'}`,
      `Correo: ${form.correo || '-'}`,
      `Servicio requerido: ${form.servicio || '-'}`,
      `Mensaje: ${form.mensaje || '-'}`
    ].join('\n');
  }, [form]);

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setSent(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent('Solicitud de cotización desde la web de ISASA Panamá');
    const body = encodeURIComponent(composedMessage);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  function handleWhatsApp() {
    if (!formRef.current?.reportValidity()) return;
    window.open(getWhatsAppUrl(composedMessage), '_blank', 'noopener,noreferrer');
  }

  return (
    <form className="contact-form reveal" onSubmit={handleSubmit} ref={formRef}>
      <div className="form-intro">
        <span className="eyebrow">Solicitud técnica</span>
        <h2>Cuéntanos qué necesita tu proyecto</h2>
        <p>La información se prepara automáticamente para enviarla al correo oficial o por WhatsApp, con los datos mínimos que ISASA Panamá necesita para orientar la cotización.</p>
      </div>
      <div className="form-grid">
        <label>
          Nombre
          <input required autoComplete="name" value={form.nombre} onChange={(event) => updateField('nombre', event.target.value)} />
        </label>
        <label>
          Empresa
          <input autoComplete="organization" value={form.empresa} onChange={(event) => updateField('empresa', event.target.value)} />
        </label>
        <label>
          Teléfono
          <input required inputMode="tel" autoComplete="tel" value={form.telefono} onChange={(event) => updateField('telefono', event.target.value)} />
        </label>
        <label>
          Correo
          <input required type="email" autoComplete="email" value={form.correo} onChange={(event) => updateField('correo', event.target.value)} />
        </label>
        <label className="full">
          Servicio requerido
          <select required value={form.servicio} onChange={(event) => updateField('servicio', event.target.value)}>
            <option value="">Seleccionar servicio</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>{service.title}</option>
            ))}
          </select>
        </label>
        <label className="full">
          Mensaje
          <textarea required rows={6} value={form.mensaje} onChange={(event) => updateField('mensaje', event.target.value)} />
        </label>
      </div>
      <div className="form-actions">
        <button className="btn btn-primary" type="submit">Preparar correo</button>
        <button className="btn btn-secondary" type="button" onClick={handleWhatsApp}>Enviar por WhatsApp</button>
      </div>
      {sent && <p className="form-note">Se abrió tu aplicación de correo con la solicitud preparada para {site.email}. Revisa el mensaje y presiona enviar.</p>}
    </form>
  );
}
