"use client";

import Image from "next/image";
import { useState, FormEvent } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
    acceptMarketing: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    whatsapp: "",
    acceptMarketing: "",
  });

  const validateForm = () => {
    const newErrors = {
      name: "",
      email: "",
      whatsapp: "",
      acceptMarketing: "",
    };

    // Validate name
    if (!formData.name.trim()) {
      newErrors.name = "Nome é obrigatório";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Nome deve ter pelo menos 3 caracteres";
    }

    // Validate email
    if (!formData.email.trim()) {
      newErrors.email = "E-mail é obrigatório";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "E-mail inválido";
    }

    // Validate WhatsApp
    if (!formData.whatsapp.trim()) {
      newErrors.whatsapp = "WhatsApp é obrigatório";
    } else {
      const cleanPhone = formData.whatsapp.replace(/\D/g, "");
      if (cleanPhone.length < 10 || cleanPhone.length > 11) {
        newErrors.whatsapp = "Número de WhatsApp inválido";
      }
    }

    // Validate marketing consent checkbox
    if (!formData.acceptMarketing) {
      newErrors.acceptMarketing = "Você precisa autorizar o recebimento de mensagens";
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error !== "");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitMessage("");

    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Save to Firebase Firestore
      await addDoc(collection(db, "marketing"), {
        name: formData.name,
        email: formData.email,
        whatsapp: formData.whatsapp,
        acceptMarketing: formData.acceptMarketing,
        createdAt: Timestamp.now(),
      });

      console.log("Form submitted successfully:", formData);
      setSubmitMessage("Cadastro realizado com sucesso!");

      // Reset form
      setTimeout(() => {
        setFormData({ name: "", email: "", whatsapp: "", acceptMarketing: false });
        setSubmitMessage("");
      }, 3000);
    } catch (error) {
      console.error("Error saving to database:", error);
      setSubmitMessage("Erro ao salvar cadastro. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 to-gray-100 font-sans px-4 py-8">
      <main className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-8">
          {/* Logo */}
          <div className="flex justify-center m-0">
            <Image
              src="/logo.png"
              alt="Bene Brasil Logo"
              width={200}
              height={50}
              priority
              className="object-contain"
            />
          </div>

          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-gray-800">
              Cadastro
            </h1>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-gray-700"
              >
                Nome Completo
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3 rounded-lg border-2 ${errors.name
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-200 focus:border-[#3b5a7d]"
                  } focus:outline-none transition-colors text-gray-800`}
                placeholder="Digite seu nome completo"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700"
              >
                E-mail
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3 rounded-lg border-2 ${errors.email
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-200 focus:border-[#3b5a7d]"
                  } focus:outline-none transition-colors text-gray-800`}
                placeholder="seu@email.com"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* WhatsApp Field */}
            <div className="space-y-2">
              <label
                htmlFor="whatsapp"
                className="block text-sm font-semibold text-gray-700"
              >
                WhatsApp
              </label>
              <input
                type="tel"
                id="whatsapp"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3 rounded-lg border-2 ${errors.whatsapp
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-200 focus:border-[#3b5a7d]"
                  } focus:outline-none transition-colors text-gray-800`}
                placeholder="(00) 00000-0000"
              />
              {errors.whatsapp && (
                <p className="text-red-500 text-sm mt-1">{errors.whatsapp}</p>
              )}
            </div>

            {/* Marketing Consent Checkbox */}
            <div className="space-y-2">
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="acceptMarketing"
                  name="acceptMarketing"
                  checked={formData.acceptMarketing}
                  onChange={(e) => {
                    setFormData({ ...formData, acceptMarketing: e.target.checked });
                    if (e.target.checked && errors.acceptMarketing) {
                      setErrors({ ...errors, acceptMarketing: "" });
                    }
                  }}
                  className="mt-1 w-5 h-5 rounded border-2 border-gray-300 text-[#3b5a7d] focus:ring-2 focus:ring-[#3b5a7d] focus:ring-offset-0 cursor-pointer flex-shrink-0"
                />
                <label
                  htmlFor="acceptMarketing"
                  className="text-sm text-gray-700 cursor-pointer select-none"
                >
                  <span className="font-semibold text-gray-800">Quero ficar por dentro!</span>
                  <br />
                  Autorizo o envio de mensagens sobre novas coleções, promoções e novidades.
                </label>
              </div>
              {errors.acceptMarketing && (
                <p className="text-red-500 text-sm">{errors.acceptMarketing}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-[#3b5a7d] to-[#4a7a8c] text-white font-semibold py-3 px-6 rounded-lg hover:from-[#2d4660] hover:to-[#3a6a7c] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              {isSubmitting ? "Enviando..." : "Cadastrar"}
            </button>

            {/* Success Message */}
            {submitMessage && (
              <div className="text-center p-3 bg-[#4a7a8c] bg-opacity-10 border-2 border-[#4a7a8c] rounded-lg">
                <p className="text-white font-semibold">{submitMessage}</p>
              </div>
            )}
          </form>

          {/* Footer */}
          <div className="text-center text-sm text-gray-500 pt-4 border-t border-gray-200">
            <p>Seus dados estão seguros conosco</p>
          </div>
        </div>
      </main>
    </div>
  );
}
