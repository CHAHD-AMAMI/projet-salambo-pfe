import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const [collaborateur, setCollaborateur] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('collaborateur');
        console.log('Stored User:', storedUser);
        if (storedUser) {
            try {
                const user = JSON.parse(storedUser);
                console.log('Parsed User:', user);
                setCollaborateur(user);
            } catch (error) {
                console.error('Erreur de parsing collaborateur:', error);
            }
        } else {
            console.warn('No collaborateur found in localStorage');
        }
    }, []);

    const goToEditProfile = () => {
        const id = collaborateur.id || collaborateur._id || ''; // Check for both 'id' and '_id'
        if (!id) {
            console.warn('No collaborateur ID found for navigation');
            return;
        }
        navigate(`/editProfile/${id}`);
    };

    return (
        <header className="flex items-center justify-between px-6 py-7 bg-white shadow-sm">
            <div className="flex items-center cursor-pointer" onClick={goToEditProfile}>
                <div className="relative w-10 h-10 mr-3">
                    <img
                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"
                        alt="Profile"
                        className="w-full h-full rounded-full object-cover"
                    />
                </div>
                <div>
                    <h3 className="font-medium text-gray-800">
                        {(collaborateur.name || '') + ' ' + (collaborateur.lastName || 'Utilisateur')}
                    </h3>
                    <p className="text-xs text-gray-500">
                        {collaborateur.fonction || 'Fonction inconnue'}
                    </p>
                </div>
            </div>
            <div className="flex-1 max-w-md mx-4">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="w-4 h-4 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <input
                        type="search"
                        className="block w-full pl-10 pr-3 py-2 rounded-full bg-gray-100 text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="Search for something"
                    />
                </div>
            </div>
            <div className="flex items-center space-x-4">
                <div className="relative">
                    <button className="p-1 text-gray-400 hover:text-gray-600 focus:outline-none">
                        <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                    </button>
                    <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
                </div>
                <button className="p-1 text-gray-400 hover:text-gray-600 focus:outline-none">
                    <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                </button>
                <button className="ml-3 px-3 py-1 bg-gray-200 rounded-full text-xs text-gray-600 hover:bg-gray-300 focus:outline-none">
                    besoin d'aide?
                </button>
            </div>
        </header>
    );
};

export default Header;