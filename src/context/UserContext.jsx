import React, { createContext, useContext, useState, useEffect } from 'react';
import showAlert from '../utils/swal';

const UserContext = createContext();

export const useUser = () => {
    return useContext(UserContext);
};

export const UserProvider = ({ children }) => {
    // --- User Profile State ---
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('truevalue_user');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    // --- Addresses State ---
    const [addresses, setAddresses] = useState(() => {
        const saved = localStorage.getItem('truevalue_addresses');
        return saved ? JSON.parse(saved) : [
            {
                id: 1, type: "Home", name: "John Doe", street: "123 Main Street",
                city: "Springfield", state: "IL", zip: "62701", phone: "+1 (555) 123-4567", isDefault: true
            },
            {
                id: 2, type: "Work", name: "John Doe", street: "456 Office Blvd, Suite 200",
                city: "Chicago", state: "IL", zip: "60601", phone: "+1 (555) 987-6543", isDefault: false
            }
        ];
    });

    // --- Orders State ---
    const [orders, setOrders] = useState(() => {
        const saved = localStorage.getItem('truevalue_orders');
        return saved ? JSON.parse(saved) : [
            {
                id: "TV-92841", status: "Shipped", date: "May 12, 2024", total: 142.50,
                items: [{ name: "Cordless Drill", quantity: 1, price: 89.99 }, { name: "Screwdriver Set", quantity: 2, price: 26.25 }],
                shippingAddress: null
            }
        ];
    });

    // --- Wishlist State ---
    const [wishlist, setWishlist] = useState(() => {
        const saved = localStorage.getItem('truevalue_wishlist');
        return saved ? JSON.parse(saved) : [];
    });

    // --- Persistence Effects ---
    useEffect(() => { localStorage.setItem('truevalue_user', JSON.stringify(user)); }, [user]);
    useEffect(() => { localStorage.setItem('truevalue_addresses', JSON.stringify(addresses)); }, [addresses]);
    useEffect(() => { localStorage.setItem('truevalue_orders', JSON.stringify(orders)); }, [orders]);
    useEffect(() => { localStorage.setItem('truevalue_wishlist', JSON.stringify(wishlist)); }, [wishlist]);

    // --- Simulation Effect for Order Status ---
    useEffect(() => {
        const interval = setInterval(() => {
            setOrders(currentOrders => {
                const updatedOrders = currentOrders.map(order => {
                    if (order.status === 'Delivered') return order;
                    if (order.status === 'Processing' && Math.random() > 0.7) return { ...order, status: 'Packed' };
                    if (order.status === 'Packed' && Math.random() > 0.7) return { ...order, status: 'Shipped' };
                    if (order.status === 'Shipped' && Math.random() > 0.8) return { ...order, status: 'Out for Delivery' };
                    if (order.status === 'Out for Delivery' && Math.random() > 0.8) return { ...order, status: 'Delivered' };
                    return order;
                });
                return JSON.stringify(updatedOrders) !== JSON.stringify(currentOrders) ? updatedOrders : currentOrders;
            });
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    // --- User Actions ---
    const login = (userData) => {
        const fullProfile = {
            id: `U-${Math.floor(Math.random() * 10000)}`,
            name: userData.fullName || userData.email.split('@')[0],
            email: userData.email,
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            level: "Silver Member",
            memberSince: new Date().getFullYear().toString(),
            phone: userData.phone || "",
            ...userData
        };
        setUser(fullProfile);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('truevalue_user');
    };

    const updateUser = (data) => setUser({ ...user, ...data });

    // --- Address Actions ---
    const addAddress = (newAddress) => {
        const addressWithId = {
            ...newAddress,
            id: addresses.length > 0 ? Math.max(...addresses.map(a => a.id)) + 1 : 1,
            isDefault: addresses.length === 0
        };
        setAddresses([...addresses, addressWithId]);
    };

    const updateAddress = (updatedAddress) => {
        setAddresses(addresses.map(addr => addr.id === updatedAddress.id ? updatedAddress : addr));
    };

    const deleteAddress = (addressId) => {
        const addressToDelete = addresses.find(addr => addr.id === addressId);
        if (addressToDelete?.isDefault && addresses.length > 1) {
            showAlert({ title: "Cannot Delete", text: "Please set another address as default before deleting this one.", icon: "warning" });
            return;
        }
        setAddresses(addresses.filter(addr => addr.id !== addressId));
    };

    const setDefaultAddress = (addressId) => {
        setAddresses(addresses.map(addr => ({ ...addr, isDefault: addr.id === addressId })));
    };

    // --- Wishlist Actions ---
    const toggleWishlist = (product) => {
        const isInWishlist = wishlist.some(item => item.id === product.id);
        if (isInWishlist) {
            setWishlist(wishlist.filter(item => item.id !== product.id));
            showAlert({ title: "Removed", text: `${product.name} removed from wishlist`, icon: "info" });
        } else {
            setWishlist([...wishlist, product]);
            showAlert({ title: "Added", text: `${product.name} added to wishlist`, icon: "success" });
        }
    };

    // --- Order Actions ---
    const placeOrder = (cartItems, total, shippingAddress) => {
        if (!user) throw new Error("User must be logged in to place an order.");

        const newOrder = {
            id: `TV-${Math.floor(10000 + Math.random() * 90000)}`,
            status: "Processing",
            date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
            total: total,
            items: cartItems.map(item => ({
                name: item.name, quantity: item.quantity, price: item.price, images: item.images, img: item.img
            })),
            shippingAddress: shippingAddress || { street: "Digital Delivery", city: "Online", state: "NA", zip: "00000" }
        };
        setOrders([newOrder, ...orders]);
        return newOrder;
    };

    const isAuthenticated = !!user;

    return (
        <UserContext.Provider value={{
            user, login, logout, updateUser, isAuthenticated,
            addresses, addAddress, updateAddress, deleteAddress, setDefaultAddress,
            orders, placeOrder,
            wishlist, toggleWishlist
        }}>
            {children}
        </UserContext.Provider>
    );
};
