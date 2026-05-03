import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-bnpp-footer text-white pt-16 pb-8">
      <div className="bnpp-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full bg-bnpp-green-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg leading-none">B</span>
              </div>
              <span className="font-bold tracking-tight text-white text-xl">
                BNP Paribas
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-6 max-w-xs italic font-serif">
              "La banque d'un monde qui change"
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-bnpp-green-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-bnpp-green-primary transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-bnpp-green-primary transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-bnpp-green-primary transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Produits */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Nos produits</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-bnpp-green-primary transition-colors">Comptes bancaires</a></li>
              <li><a href="#" className="hover:text-bnpp-green-primary transition-colors">Cartes de paiement</a></li>
              <li><a href="#" className="hover:text-bnpp-green-primary transition-colors">Crédits</a></li>
              <li><a href="#" className="hover:text-bnpp-green-primary transition-colors">Épargne</a></li>
              <li><a href="#" className="hover:text-bnpp-green-primary transition-colors">Assurances</a></li>
              <li><a href="#" className="hover:text-bnpp-green-primary transition-colors">Bourse</a></li>
            </ul>
          </div>

          {/* Aide */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Aide & Contact</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-bnpp-green-primary transition-colors">Centre d'aide</a></li>
              <li><a href="#" className="hover:text-bnpp-green-primary transition-colors">Nous contacter</a></li>
              <li><a href="#" className="hover:text-bnpp-green-primary transition-colors">Trouver une agence</a></li>
              <li><a href="#" className="hover:text-bnpp-green-primary transition-colors">Réclamations</a></li>
              <li><a href="#" className="hover:text-bnpp-green-primary transition-colors">Accessibilité</a></li>
            </ul>
          </div>

          {/* Légal */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Informations légales</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-bnpp-green-primary transition-colors">Mentions légales</a></li>
              <li><a href="#" className="hover:text-bnpp-green-primary transition-colors">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-bnpp-green-primary transition-colors">Cookies</a></li>
              <li><a href="#" className="hover:text-bnpp-green-primary transition-colors">Sécurité</a></li>
              <li><a href="#" className="hover:text-bnpp-green-primary transition-colors">Contrat porteur</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-500 uppercase tracking-widest">
          <div>© 2024 BNP Paribas. Tous droits réservés.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">FR</a>
            <a href="#" className="hover:text-white">EN</a>
            <a href="#" className="hover:text-white">ES</a>
          </div>
          <div>BNP Paribas SA - RCS Paris B 662 042 449</div>
        </div>
      </div>
    </footer>
  );
}
