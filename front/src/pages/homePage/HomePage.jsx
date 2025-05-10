"use client"

import { useState, useEffect } from "react"
import { ArrowRight, Check, Menu, X, ChevronDown } from "lucide-react"
import { Link } from 'react-router-dom';

import { motion, AnimatePresence } from "framer-motion"
import './styles.css';
import compta from "../../assets/compta.jpg";
import compta1 from "../../assets/compta1.png";
import compta2 from "../../assets/compta2.jpg";
import compta3 from "../../assets/compta3.jpg";
import compta4 from "../../assets/compta4.jpg";
import paypal from "../../assets/paypal.png";
import axios from 'axios';
import SeConnecter from "../login/SeConnecter";

import LogoSplash from "../../components/LogoSplash";








export default function HomePage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [activeSection, setActiveSection] = useState("")
    const [isScrolled, setIsScrolled] = useState(false)
    const [showAllServices, setShowAllServices] = useState(false);
    const services = [
        {
            id: 1,
            title: "Secrétariat comptable",
            description: "Gestion des opérations comptables courantes, saisie comptable, élaboration des bilans et liasses fiscales.",
            iconPath: "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
        },
        {
            id: 2,
            title: "Relation client",
            description: "Prise en charge complète de la relation client, gestion des appels, suivi des dossiers clients, fidélisation.",
            iconPath: "M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
        },
        {
            id: 3,
            title: "Gestion des boîtes mails",
            description: "Organisation et gestion des courriers électroniques professionnels, filtrage des spams, organisation par priorité.",
            iconPath: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        },
        {
            id: 4,
            title: "Recouvrement des impayés",
            description: "Système de relances écrites et téléphoniques, suivi rigoureux des créances pour un recouvrement rapide.",
            iconPath: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        },
        {
            id: 5,
            title: "Développement de réseaux",
            description: "Création et gestion de réseaux professionnels, facilitation des partenariats et opportunités d'affaires.",
            iconPath: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
        },
        {
            id: 6,
            title: "Externalisation comptable",
            description: "Prestations comptables externalisées: Saisie courante, situations trimestrielles, reportings, bilan de fin d’exercice, télétransmission de la liasse fiscale, plaquette des comptes pour le greffe du tribunal de commerce",
            iconPath: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
        },
        {
            id: 7,
            title: "Intermédiaire de vente",
            description: "Mise en place d’interfaces front/back office pour les cabinets d’expertise-comptable.  Facilitation de la communication entre les différents services et clients.",
            iconPath: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
        },
        {
            id: 8,
            title: "Applications web développées",
            description: "Création de CRM et mini-ERP sur mesure.  Développement d'applications web adaptées aux besoins spécifiques de chaque entreprise.",
            iconPath: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
        },
        {
            id: 9,
            title: "Élaboration des plans d’affaires",
            description: "Aide à la rédaction de business plans structurés.  Planification stratégique pour le développement de l'entreprise. ",
            iconPath: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
        },
        {
            id: 10,
            title: "Montage dossier de financement",
            description: "Assistance dans la constitution de dossiers de financement.  Conseils pour l'obtention de crédits ou subventions.",
            iconPath: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
        },
        {
            id: 10,
            title: "Formation de la gestion d’entreprise ",
            description: "Programmes de formation pour maîtriser les fondamentaux de la gestion d'une entreprise.  Sessions de formation adaptées aux besoins des dirigeants de TPE et PME.",
            iconPath: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
        },
        {
            id: 11,
            title: "Création des sociétés  ",
            description: "Services complets pour la création, la transformation ou la liquidation d'entreprises.  Conseils juridiques et administratifs pour chaque étape du cycle de vie de l'entreprise.",
            iconPath: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
        },
        {
            id: 12,
            title: "Stratégie de marketing digital",
            description: "Élaboration et mise en œuvre de stratégies marketing.  Augmentation de la visibilité et des ventes grâce à des campagnes ciblées. ",
            iconPath: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
        },
        {
            id: 13,
            title: "Développement de votre business ",
            description: "Conseil et accompagnement pour le développement des affaires.  Création de partenariats stratégiques pour la croissance de l'entreprise",
            iconPath: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
        },


    ];
    const visibleServices = showAllServices ? services : services.slice(0, 3);

    const toggleShowAllServices = () => {
        setShowAllServices(!showAllServices);
    };


    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)

            // Determine active section based on scroll position
            const sections = document.querySelectorAll("section[id]")
            const scrollPosition = window.scrollY + 100

            sections.forEach((section) => {
                const sectionTop = section.offsetTop
                const sectionHeight = section.offsetHeight
                const sectionId = section.getAttribute("id") || ""

                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    setActiveSection(sectionId)
                }
            })
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            message: formData.get('message'),
        };

        try {
            await axios.post('http://localhost:4000/contact', data);
            alert('Message envoyé avec succès.');
            e.target.reset();
        } catch (error) {
            console.error(error);
            alert("Erreur lors de l'envoi.");
        }
    };


    return (

        <div className="flex flex-col min-h-screen font-sans">
            {/* Header */}
            <header
                className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-sm shadow-sm py-3" : "bg-transparent py-5"
                    }`}
            >
                <div className="container mx-auto px-4 flex justify-between items-center">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center">
                            <img
                                src={compta}
                                alt="Salambo Proserv"
                                width={60}
                                height={60}
                                className="h-10 w-auto"
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-8">
                        <a
                            href="#services"
                            className={`text-sm font-medium hover:text-blue-600 transition-colors duration-200 ${activeSection === "services" ? "text-blue-600" : "text-gray-700"
                                }`}
                        >
                            Nos Services
                        </a>
                        <a
                            href="#forfaits"
                            className={`text-sm font-medium hover:text-blue-600 transition-colors duration-200 ${activeSection === "forfaits" ? "text-blue-600" : "text-gray-700"
                                }`}
                        >
                            Forfaits
                        </a>
                        <a
                            href="#memo"
                            className={`text-sm font-medium hover:text-blue-600 transition-colors duration-200 ${activeSection === "memo" ? "text-blue-600" : "text-gray-700"
                                }`}
                        >
                            MEMO
                        </a>
                        <a
                            href="#partenaires"
                            className={`text-sm font-medium hover:text-blue-600 transition-colors duration-200 ${activeSection === "partenaires" ? "text-blue-600" : "text-gray-700"
                                }`}
                        >
                            Partenaires
                        </a>
                        <a
                            href="#contact"
                            className={`text-sm font-medium hover:text-blue-600 transition-colors duration-200 ${activeSection === "contact" ? "text-blue-600" : "text-gray-700"
                                }`}
                        >
                            Contact
                        </a>
                        <a
                            href="/seconnecter"
                            className="text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 px-5 py-2.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
                        >
                            Espace Client
                        </a>
                    </nav>


                    {/* Mobile Menu Button */}
                    <button className="lg:hidden text-gray-700 focus:outline-none" onClick={toggleMenu} aria-label="Toggle menu">
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="lg:hidden bg-white/95 backdrop-blur-sm shadow-lg overflow-hidden"
                        >
                            <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
                                <Link
                                    href="#services"
                                    className="text-gray-700 hover:text-blue-600 py-2 border-b border-gray-100 transition-colors duration-200"
                                    onClick={toggleMenu}
                                >
                                    Nos Services
                                </Link>
                                <Link
                                    href="#forfaits"
                                    className="text-gray-700 hover:text-blue-600 py-2 border-b border-gray-100 transition-colors duration-200"
                                    onClick={toggleMenu}
                                >
                                    Forfaits
                                </Link>
                                <Link
                                    href="#memo"
                                    className="text-gray-700 hover:text-blue-600 py-2 border-b border-gray-100 transition-colors duration-200"
                                    onClick={toggleMenu}
                                >
                                    MEMO
                                </Link>
                                <Link
                                    href="#partenaires"
                                    className="text-gray-700 hover:text-blue-600 py-2 border-b border-gray-100 transition-colors duration-200"
                                    onClick={toggleMenu}
                                >
                                    Partenaires
                                </Link>
                                <Link
                                    href="#contact"
                                    className="text-gray-700 hover:text-blue-600 py-2 border-b border-gray-100 transition-colors duration-200"
                                    onClick={toggleMenu}
                                >
                                    Contact
                                </Link>
                                <Link
                                    href="/seconnecter"
                                    className="text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 px-5 py-2.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg text-center"
                                    onClick={toggleMenu}
                                >
                                    Espace Client
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            <main className="flex-grow">
                {/* Hero Section */}
                <section className="relative pt-32 pb-20 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 z-0"></div>
                    <div className="absolute top-0 left-0 w-full h-full z-0 opacity-10">
                        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <defs>
                                <pattern id="grid" width="8" height="8" patternUnits="userSpaceOnUse">
                                    <path d="M 8 0 L 0 0 0 8" fill="none" stroke="currentColor" strokeWidth="0.5" />
                                </pattern>
                            </defs>
                            <rect width="100" height="100" fill="url(#grid)" />
                        </svg>
                    </div>
                    <div className="container mx-auto px-4 relative z-10">
                        <div className="flex flex-col lg:flex-row items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                className="lg:w-1/2 mb-10 lg:mb-0"
                            >
                                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6 leading-tight">
                                    Votre succès , notre mission ,
                                </h1>
                                <p className="text-lg text-gray-600 mb-8 max-w-xl leading-relaxed">
                                    Salambo Proserv accompagne les TPE et PME dans leur gestion administrative, comptable et sociale pour
                                    optimiser leur performance et leur croissance.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <a
                                        href="#services"
                                        className="group bg-gradient-to-r from-blue-500 to-blue-400 hover:from-blue-600 hover:to-blue-500 text-white font-medium px-8 py-3.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center"
                                    >
                                        Découvrir nos services{" "}
                                        <ArrowRight
                                            size={16}
                                            className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
                                        />
                                    </a>

                                    <a
                                        href="#contact"
                                        className="bg-white hover:bg-gray-50 text-blue-600 border border-blue-200 font-medium px-8 py-3.5 rounded-full transition-all duration-300 shadow-sm hover:shadow-md flex items-center justify-center"
                                    >
                                        Nous contacter
                                    </a>

                                </div>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="lg:w-1/2"
                            >
                                <div className="relative -mt-12">
                                    <div className="absolute -inset-1 bg-gradient-to-tr from-blue-600 to-blue-400 rounded-2xl blur opacity-20"></div>
                                    <img
                                        src={compta}
                                        alt="Salambo Proserv Services"
                                        width={550}
                                        height={100}
                                        className="relative rounded-2xl shadow-2xl object-cover"
                                    />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full overflow-hidden">
                        <svg
                            className="relative block w-full h-[50px] text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 1200 120"
                            preserveAspectRatio="none"
                        >
                            <path
                                d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
                                className="fill-white"
                            ></path>
                        </svg>
                    </div>
                </section>

                {/* Services Section */}
                <section id="services" className="py-20 bg-white relative">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <div className="inline-block">
                                <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-4">
                                    Nos Services
                                </span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                                Des solutions adaptées à vos besoins
                            </h2>
                            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                                Nous proposons une gamme complète de services pour accompagner votre entreprise dans sa croissance et
                                optimiser sa gestion administrative et financière.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {visibleServices.map((service, index) => (
                                <motion.div
                                    key={service.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
                                    viewport={{ once: true }}
                                    style={{ boxShadow: '0 10px 30px rgba(0, 0, 0, 0.35)' }}
                                    className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
                                >
                                    <div className="p-8">
                                        {/* Icon + Title in same line */}
                                        <div className="flex items-center gap-4 mb-6">
                                            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-7 w-7 text-white"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d={service.iconPath}
                                                    />
                                                </svg>
                                            </div>
                                            <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                                                {service.title}
                                            </h3>
                                        </div>

                                        {/* Description */}
                                        <p className="text-gray-600 mb-6 leading-relaxed">
                                            {service.description}
                                        </p>

                                        {/* Link */}
                                        <a
                                            href="#"
                                            onClick={(e) => e.preventDefault()} // Prevent scroll to top
                                            className="inline-flex items-center text-blue-600 font-medium group-hover:text-blue-700 transition-colors duration-300"
                                        >
                                            <span className="border-b border-blue-600 group-hover:border-blue-700 pb-0.5">En savoir plus</span>
                                            <ArrowRight
                                                size={16}
                                                className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
                                            />
                                        </a>
                                    </div>

                                </motion.div>
                            ))}
                        </div>

                        <div className="text-center mt-12">
                            <button
                                onClick={toggleShowAllServices}
                                className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors duration-300 group"
                            >
                                <span className="border-b border-blue-600 group-hover:border-blue-700 pb-0.5">
                                    {showAllServices ? 'Voir moins de services' : 'Voir tous nos services'}
                                </span>
                                <ArrowRight
                                    size={16}
                                    className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
                                />
                            </button>
                        </div>
                    </div>
                </section>
                {/* Forfaits Section */}
                <section id="forfaits" className="py-20 bg-gradient-to-b from-white to-blue-50 relative">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCJmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwYXRoIGQ9Ik0wIDYwTDYwIDBIMFY2MFoiIGZpbGw9IiNmMGY5ZmYiLz48L3N2Zz4=')]"></div>
                    <div className="container mx-auto px-4 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <div className="inline-block">
                                <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-4">
                                    Nos Forfaits
                                </span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                                Des solutions adaptées à chaque besoin
                            </h2>
                            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                                Choisissez le forfait qui correspond le mieux aux besoins de votre entreprise. Des solutions adaptées à
                                chaque étape de votre développement.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                            {/* Forfait 1 */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                            >
                                <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-8 text-white text-center">
                                    <h3 className="text-2xl font-bold mb-2">Forfait Essentiel</h3>
                                    <div className="text-5xl font-bold mb-1">500€</div>
                                    <p className="text-blue-100">par mois</p>
                                </div>
                                <div className="p-8">
                                    <ul className="space-y-4">
                                        <li className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Gestion de la relation client</span>
                                        </li>
                                        <li className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Gestion des emails professionnels</span>
                                        </li>
                                        <li className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Secrétariat comptable de base</span>
                                        </li>
                                        <li className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Assistance téléphonique</span>
                                        </li>
                                        <li className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Accès à l'espace client</span>
                                        </li>
                                    </ul>
                                    <div className="mt-8">
                                        <Link
                                            href="#contact"
                                            className="block text-center bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-medium px-6 py-3.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
                                        >
                                            Souscrire
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Forfait 2 */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 md:scale-105 z-10"
                            >
                                <div className="bg-gradient-to-r from-blue-700 to-blue-600 p-8 text-white text-center relative">
                                    <div className="absolute top-0 right-0 bg-yellow-400 text-blue-800 text-xs font-bold px-3 py-1 transform translate-x-2 -translate-y-2 rotate-3 rounded shadow-md">
                                        POPULAIRE
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2">Forfait Business</h3>
                                    <div className="text-5xl font-bold mb-1">800€</div>
                                    <p className="text-blue-100">par mois</p>
                                </div>
                                <div className="p-8">
                                    <ul className="space-y-4">
                                        <li className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Tous les services du forfait Essentiel</span>
                                        </li>
                                        <li className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Recouvrement des impayés</span>
                                        </li>
                                        <li className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Élaboration des plans d'affaires</span>
                                        </li>
                                        <li className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Formation aux bases de gestion</span>
                                        </li>
                                        <li className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Montage dossier de financement</span>
                                        </li>
                                    </ul>
                                    <div className="mt-8">
                                        <Link
                                            href="#contact"
                                            className="block text-center bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-800 hover:to-blue-700 text-white font-medium px-6 py-3.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
                                        >
                                            Souscrire
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Forfait 3 */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                            >
                                <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-8 text-white text-center">
                                    <h3 className="text-2xl font-bold mb-2">Forfait Premium</h3>
                                    <div className="text-5xl font-bold mb-1">1200€</div>
                                    <p className="text-blue-100">par mois</p>
                                </div>
                                <div className="p-8">
                                    <ul className="space-y-4">
                                        <li className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Tous les services du forfait Business</span>
                                        </li>
                                        <li className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Développement de réseaux d'affaires</span>
                                        </li>
                                        <li className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Externalisation comptable complète</span>
                                        </li>
                                        <li className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Stratégie marketing et commerciale</span>
                                        </li>
                                        <li className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Développement business et partenariats</span>
                                        </li>
                                    </ul>
                                    <div className="mt-8">
                                        <Link
                                            href="#contact"
                                            className="block text-center bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-medium px-6 py-3.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
                                        >
                                            Souscrire
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* MEMO Section */}
                <section id="memo" className="py-20 bg-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50 rounded-l-full opacity-50"></div>
                    <div className="container mx-auto px-4 relative z-10">
                        <div className="flex flex-col lg:flex-row items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                                className="lg:w-1/2 mb-10 lg:mb-0 lg:pr-12"
                            >
                                <div className="inline-block">
                                    <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-4">
                                        Notre Solution
                                    </span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                                    MEMO - <span className="text-blue-600">Solution Hybride</span> pour votre entreprise
                                </h2>
                                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                                    MEMO est un logiciel hybride avancé qui transforme la gestion de votre entreprise. Après avoir
                                    rencontré un grand succès en France, en Italie et aux États-Unis, MEMO est désormais disponible en
                                    exclusivité sur le marché tunisien.
                                </p>
                                <div className="mb-8">
                                    <h3 className="text-xl font-bold text-gray-800 mb-4">Fonctionnalités Clés :</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">CRM</span>
                                        </div>
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">CRP</span>
                                        </div>
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Facturation</span>
                                        </div>
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">GED</span>
                                        </div>
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Gestion de projets</span>
                                        </div>
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Chantiers</span>
                                        </div>
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Job manager</span>
                                        </div>
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                <Check size={14} className="text-blue-600" />
                                            </div>
                                            <span className="text-gray-700">Account manager</span>
                                        </div>
                                    </div>
                                </div>

                                <Link
                                    href="#contact"
                                    className="inline-flex items-center bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-medium px-8 py-3.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg group"
                                >
                                    Découvrir MEMO{" "}
                                    <ArrowRight
                                        size={16}
                                        className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
                                    />
                                </Link>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                viewport={{ once: true }}

                                className="lg:w-1/2 "
                            >
                                <div className="relative">
                                    <div className="absolute -inset-1 bg-gradient-to-tr from-blue-600 to-blue-400 rounded-2xl blur opacity-20"></div>
                                    <div className="bg-white rounded-2xl p-8 shadow-xl relative">
                                        <img
                                            src="/placeholder.svg?height=400&width=500"
                                            alt="MEMO Solution"
                                            width={450}
                                            height={400}
                                            className="rounded-xl mb-6 mx-auto shadow-lg"
                                        />
                                        <h3 className="text-xl font-bold text-gray-800 mb-4">Avantages de MEMO</h3>
                                        <ul className="space-y-4">
                                            <li className="flex items-start">
                                                <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                    <Check size={14} className="text-blue-600" />
                                                </div>
                                                <span className="text-gray-700">
                                                    Ajustabilité selon les besoins spécifiques de votre secteur
                                                </span>
                                            </li>
                                            <li className="flex items-start">
                                                <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                    <Check size={14} className="text-blue-600" />
                                                </div>
                                                <span className="text-gray-700">Tarification compétitive adaptée au marché tunisien</span>
                                            </li>
                                            <li className="flex items-start">
                                                <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                    <Check size={14} className="text-blue-600" />
                                                </div>
                                                <span className="text-gray-700">Économies significatives sur les coûts de gestion</span>
                                            </li>
                                            <li className="flex items-start">
                                                <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                    <Check size={14} className="text-blue-600" />
                                                </div>
                                                <span className="text-gray-700">Suivi en temps réel et statistiques avancées</span>
                                            </li>
                                            <li className="flex items-start">
                                                <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                                                    <Check size={14} className="text-blue-600" />
                                                </div>
                                                <span className="text-gray-700">
                                                    Idéal pour les activités B2B, cabinets d'architecture, agences de communication, BTP et
                                                    sécurité
                                                </span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>
                {/* ACTUALITÉ COMPTABLE */}
                <section id="blog" className="px-6 py-10">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 text-center">Blogs</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Article 1 */}
                        <div className="bg-white rounded-xl shadow p-4">
                            <div className="relative">
                                <img src={compta2} alt="" className="rounded-md w-full h-48 object-cover" />
                                <div className="absolute bottom-2 right-2 bg-yellow-300 text-black font-bold px-2 py-1 text-sm rounded">
                                    29 Jan
                                </div>
                            </div>
                            <p className="mt-2 text-sm text-gray-600">January 29, 2025</p>
                            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">Comment bien déclarer son chiffre d’affaires et éviter les erreurs ?</h3>
                            <button className="text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 px-3 py-1.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg text-center">En savoir plus</button>
                        </div>

                        {/* Article 2 */}
                        <div className="bg-white rounded-xl shadow p-4">
                            <div className="relative">
                                <img src={compta3} alt="" className="rounded-md w-full h-48 object-cover" />
                                <div className="absolute bottom-2 right-2 bg-yellow-300 text-black font-bold px-2 py-1 text-sm rounded">
                                    09 Nov
                                </div>
                            </div>
                            <p className="mt-2 text-sm text-gray-600">November 09, 2024</p>
                            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">Identifier les dépenses et les impacts fiscaux d’une SCI familiale en 2024.</h3>
                            <button className="text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 px-3 py-1.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg text-center">En savoir plus</button>
                        </div>

                        {/* Article 3 */}
                        <div className="bg-white rounded-xl shadow p-4">
                            <div className="relative">
                                <img src={compta4} alt="" className="rounded-md w-full h-48 object-cover" />
                                <div className="absolute bottom-2 right-2 bg-yellow-300 text-black font-bold px-2 py-1 text-sm rounded">
                                    10 Oct
                                </div>
                            </div>
                            <p className="mt-2 text-sm text-gray-600">October 10, 2024</p>
                            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">Micro-entreprise ou société : quel statut choisir pour son activité ?</h3>
                            <button className="text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 px-3 py-1.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg text-center">En savoir plus</button>
                        </div>
                    </div>

                    <div className="text-center mt-6">
                        <button className="text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 px-5 py-2.5  w-200 rounded-full transition-all duration-300 shadow-md hover:shadow-lg text-center">Voir plus</button>
                    </div>
                </section>





                {/* Partenaires Section */}
                <section id="partenaires" className="py-20 bg-gradient-to-b from-white to-blue-50 relative">
                    <div className="container mx-auto px-4 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <div className="inline-block">
                                <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-4">
                                    Nos Partenaires
                                </span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                                Un réseau de confiance à votre service
                            </h2>
                            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                                Nous collaborons avec un réseau de partenaires de confiance pour vous offrir des services
                                complémentaires de qualité.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center"
                        >
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="flex justify-center group">
                                    <img
                                        src={paypal}
                                        alt={`Partenaire ${i}`}
                                        width={160}
                                        height={80}
                                        className="grayscale hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
                                    />
                                </div>
                            ))}
                        </motion.div>


                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="py-20 bg-white relative">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col lg:flex-row">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                                className="lg:w-1/2 mb-10 lg:mb-0 lg:pr-12"
                            >
                                <div className="inline-block">
                                    <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-4">
                                        Contact
                                    </span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                                    Discutons de votre <span className="text-blue-600">projet</span>
                                </h2>
                                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                    Vous avez des questions ou souhaitez en savoir plus sur nos services ? N'hésitez pas à nous contacter.
                                    Notre équipe est à votre disposition pour vous accompagner.
                                </p>

                                <div className="space-y-6">
                                    <div className="flex items-start group">
                                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-blue-200 transition-colors duration-300">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-5 w-5 text-blue-600"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                                />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors duration-300">
                                                Téléphone
                                            </h3>
                                            <p className="text-gray-600">+33 1 23 45 67 89</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start group">
                                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-blue-200 transition-colors duration-300">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-5 w-5 text-blue-600"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                                />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors duration-300">
                                                Email
                                            </h3>
                                            <p className="text-gray-600">contact@salambo-proserv.com</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start group">
                                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-blue-200 transition-colors duration-300">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-5 w-5 text-blue-600"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                                />
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                                />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors duration-300">
                                                Adresse
                                            </h3>
                                            <p className="text-gray-600">123 Avenue des Affaires, 75001 Paris, France</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                viewport={{ once: true }}
                                className="lg:w-1/2"
                            >
                                <div className="relative">
                                    <div className="absolute -inset-1 bg-gradient-to-tr from-blue-600 to-blue-400 rounded-2xl blur opacity-20"></div>
                                    <div className="bg-white rounded-2xl p-8 shadow-xl relative">
                                        <h3 className="text-2xl font-bold text-gray-800 mb-6">Envoyez-nous un message</h3>
                                        <form className="space-y-6" onSubmit={handleSubmit}>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div>
                                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                                        Nom
                                                    </label>
                                                    <input
                                                        type="text"
                                                        id="name"
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-300"
                                                        placeholder="Votre nom"
                                                    />
                                                </div>
                                                <div>
                                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                                        Email
                                                    </label>
                                                    <input
                                                        type="email"
                                                        id="email"
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-300"
                                                        placeholder="Votre email"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                                                    Téléphone
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="phone"
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-300"
                                                    placeholder="Votre numéro de téléphone"
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                                                    Message
                                                </label>
                                                <textarea
                                                    id="message"
                                                    rows={4}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-300"
                                                    placeholder="Votre message"
                                                ></textarea>
                                            </div>
                                            <div>
                                                <button
                                                    type="submit"
                                                    className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-medium px-6 py-3.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
                                                >
                                                    Envoyer
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-500 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10">
                        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <defs>
                                <pattern id="grid-cta" width="8" height="8" patternUnits="userSpaceOnUse">
                                    <path d="M 8 0 L 0 0 0 8" fill="none" stroke="currentColor" strokeWidth="0.5" />
                                </pattern>
                            </defs>
                            <rect width="100" height="100" fill="url(#grid-cta)" />
                        </svg>
                    </div>
                    <div className="container mx-auto px-4 text-center relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                                Prêt à transformer votre gestion d'entreprise ?
                            </h2>
                            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
                                Rejoignez les nombreuses entreprises qui font confiance à Salambo Proserv pour optimiser leur
                                performance.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <a
                                    href="#forfaits"
                                    className="bg-white hover:bg-gray-100 text-blue-600 font-medium px-8 py-3.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
                                >
                                    Voir nos forfaits
                                </a>


                            </div>
                        </motion.div>
                    </div>
                </section>




            </main>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-16">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                        <div>
                            <h3 className="text-xl font-bold mb-6">Salambo Proserv</h3>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                Votre partenaire de confiance pour la gestion administrative, comptable et sociale de votre entreprise.
                            </p>
                            <div className="flex space-x-4">
                                <a
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all duration-300"
                                >
                                    <span className="sr-only">Facebook</span>
                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path
                                            fillRule="evenodd"
                                            d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </a>
                                <a
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all duration-300"
                                >
                                    <span className="sr-only">Twitter</span>
                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                                    </svg>
                                </a>
                                <a
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all duration-300"
                                >
                                    <span className="sr-only">LinkedIn</span>
                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path
                                            fillRule="evenodd"
                                            d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </a>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-6">Services</h3>
                            <ul className="space-y-3">
                                <li>
                                    <a
                                        href="#services"
                                        className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center"
                                    >
                                        <ChevronDown size={16} className="mr-2 transform rotate-270" />
                                        <span>Secrétariat comptable</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center"
                                    >
                                        <ChevronDown size={16} className="mr-2 transform rotate-270" />
                                        <span>Relation client</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center"
                                    >
                                        <ChevronDown size={16} className="mr-2 transform rotate-270" />
                                        <span>Gestion des boîtes mails</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center"
                                    >
                                        <ChevronDown size={16} className="mr-2 transform rotate-270" />
                                        <span>Recouvrement des impayés</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center"
                                    >
                                        <ChevronDown size={16} className="mr-2 transform rotate-270" />
                                        <span>Développement de réseaux</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-6">Liens utiles</h3>
                            <ul className="space-y-3">
                                <li>
                                    <a
                                        href="#partenaires"
                                        className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center"
                                    >
                                        <ChevronDown size={16} className="mr-2 transform rotate-270" />
                                        <span>À propos</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#forfaits"
                                        className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center"
                                    >
                                        <ChevronDown size={16} className="mr-2 transform rotate-270" />
                                        <span>Forfaits</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#memo"
                                        className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center"
                                    >
                                        <ChevronDown size={16} className="mr-2 transform rotate-270" />
                                        <span>MEMO</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#blog"
                                        className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center"
                                    >
                                        <ChevronDown size={16} className="mr-2 transform rotate-270" />
                                        <span>Blog</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#contact"
                                        className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center"
                                    >
                                        <ChevronDown size={16} className="mr-2 transform rotate-270" />
                                        <span>Contact</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-6">Contact</h3>
                            <ul className="space-y-3 text-gray-400">
                                <li className="flex items-start">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-5 w-5 mr-3 mt-0.5 text-gray-500"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                        />
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                        />
                                    </svg>
                                    <span>123 Avenue des Affaires, 75001 Paris, France</span>
                                </li>
                                <li className="flex items-start">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-5 w-5 mr-3 mt-0.5 text-gray-500"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                        />
                                    </svg>
                                    <span>+33 1 23 45 67 89</span>
                                </li>
                                <li className="flex items-start">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-5 w-5 mr-3 mt-0.5 text-gray-500"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                        />
                                    </svg>
                                    <span>contact@salambo-proserv.com</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
                        <p>&copy; {new Date().getFullYear()} Salambo Proserv. Tous droits réservés.</p>
                    </div>

                </div>

            </footer>
        </div>

    )
}
