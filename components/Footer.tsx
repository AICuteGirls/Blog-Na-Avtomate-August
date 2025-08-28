
import React from 'react';
import { CONTACTS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="contacts" className="py-12 bg-black/50 border-t border-purple-900/50">
      <div className="container mx-auto px-4 text-center text-gray-400">
        <h3 className="text-2xl font-bold text-white mb-4">Свяжитесь с нами</h3>
        <div className="flex justify-center items-center space-x-6 mb-6">
            <a href={`https://wa.me/${CONTACTS.WhatsApp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp: {CONTACTS.WhatsApp}</a>
            <a href={`https://t.me/${CONTACTS.Telegram.substring(1)}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Telegram: {CONTACTS.Telegram}</a>
            <a href={`https://vk.com/${CONTACTS.VK.substring(1)}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">VK: {CONTACTS.VK}</a>
        </div>
        <p>&copy; {new Date().getFullYear()} Блог на автомате. Все права защищены.</p>
      </div>
    </footer>
  );
};

export default Footer;
