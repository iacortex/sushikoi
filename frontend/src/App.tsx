import React, { useState, useEffect } from 'react';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

interface CartItem extends MenuItem {
  quantity: number;
}

interface Category {
  id: string;
  name: string;
  icon: string;
}

const SushiKoiApp: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('entradas');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Categorías basadas en las imágenes
  const categories: Category[] = [
    { id: 'entradas', name: 'Entradas y Platos Individuales', icon: '🍤' },
    { id: 'promociones', name: 'Promociones', icon: '🏷️' },
    { id: 'rolls-premium', name: 'Rolls Premium', icon: '🍣' },
    { id: 'envueltos-palta', name: 'Envueltos En Palta', icon: '🥑' },
    { id: 'envueltos-salmon', name: 'Envuelto En Salmón', icon: '🐟' },
    { id: 'envueltos-sesamo', name: 'Envuelto En Sésamo, Ciboulette o Merken', icon: '🌱' },
    { id: 'envueltos-queso', name: 'Envuelto En Queso Crema', icon: '🧀' },
    { id: 'futomaki', name: 'Futomaki Envuelto En Nori', icon: '🌿' },
    { id: 'rolls-arroz', name: 'Rolls Sin Arroz', icon: '🍣' },
    { id: 'rolls-panko', name: 'Rolls Calientes Panko', icon: '🔥' },
    { id: 'rolls-especiales', name: 'Rolls Especiales: Envuelto En Palta/Salmón', icon: '⭐' },
    { id: 'rolls-vegetarianos', name: 'Rolls Vegetarianos', icon: '🥬' },
    { id: 'hosomaki', name: 'Hosomaki Envuelto En Nori', icon: '🍱' }
  ];

  // Datos del menú basados en las imágenes
  const sampleMenuItems: MenuItem[] = [
    // Entradas y Platos Individuales
    {
      id: 1,
      name: "ARROLLADOS PRIMAVERA",
      description: "5 unidades",
      price: 3200,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 2,
      name: "EBI FURAY",
      description: "CAMARON ECUATORIANO FURAY (5 unidades)",
      price: 5190,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 3,
      name: "PALITOS DE POLLO FURAY",
      description: "5 Bastones de pollo apanado",
      price: 4290,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 4,
      name: "TEQUEÑOS",
      description: "5 Unidades",
      price: 3990,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 5,
      name: "EMPANADAS DE QUESO",
      description: "Empanadas artesanales rellenas de queso. 6 unidades",
      price: 4290,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 6,
      name: "CEVICHE",
      description: "Ceviche mixto de salmón, kanikama, camarón, verduras mixtas, flor de palta, canchita y leche de tigre, 500grs.",
      price: 9990,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 7,
      name: "GOHAN",
      description: "Base de arroz con salmón, camarón furay, queso, palta, cebollín, tocino, toque de sésamo.",
      price: 8990,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 8,
      name: "SUSHI BURGER POLLO",
      description: "rellena pollo tocino palta queso chedar arroz. viene con una bebida de 220ml (sprite o fanta)",
      price: 8990,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 9,
      name: "SUSHI BURGER VEGETARIANA",
      description: "Tres verduras a elección y queso crema. viene con una bebida de 220ml (sprite o fanta)",
      price: 8990,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 10,
      name: "SUSHI BURGER SALMON",
      description: "rellena salmón, palta, queso crema, cebollín y arroz. viene con una bebida de 220ml (sprite o fanta)",
      price: 8990,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },

    // Handrolls
    {
      id: 11,
      name: "HANDROLL DE PULPO",
      description: "Handroll relleno de pulpo, queso y morrón. (No sujeto a cambios)",
      price: 6000,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 12,
      name: "HANDROLL VEGETARIANO",
      description: "RELLENO DE QUESO CREMA Y DOS VERDURAS A ELECCION",
      price: 5000,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 13,
      name: "HANDROLL CAMARON QUESO CEBOLLIN",
      description: "relleno camarón queso cebollín",
      price: 5500,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 14,
      name: "HANDROLL CAMARON QUESO PALTA",
      description: "HANDROLL CAMARON QUESO PALTA",
      price: 5500,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 15,
      name: "HANDROLL POLLO QUESO CEBOLLIN",
      description: "relleno pollo queso cebollín",
      price: 4600,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 16,
      name: "HANDROLL POLLO QUESO PALTA",
      description: "RELLENO POLLO PALTA QUESO",
      price: 4600,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 17,
      name: "HANDROLL KANIKAMA QUESO CEBOLLIN",
      description: "",
      price: 4600,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 18,
      name: "HANDROLL KANIKAMA QUESO PALTA",
      description: "HANDROLLL KANIKAMA",
      price: 4600,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 19,
      name: "HANDROLL SALMON QUESO CEBOLLIN",
      description: "relleno salmón queso cebollín",
      price: 5500,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 20,
      name: "HANDROLL SALMON QUESO PALTA",
      description: "HANDROLL SALMON QUESO PALTA",
      price: 5500,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },
    {
      id: 21,
      name: "RAMEN",
      description: "Base caldo Koi acompañado de fideos de arroz, láminas de cerdo ahumado, huevo estilo asiático, cebollín, toque de sésamo",
      price: 5990,
      category: "entradas",
      image: "/api/placeholder/150/100"
    },

    // Promociones
    {
      id: 22,
      name: "PROMO FRITOS 36",
      description: "9 Fritos salmón queso cebollín, 9 fritos kanikama palta, 9 fritos pollo queso cebollín, 9 choclo queso morrón",
      price: 23990,
      category: "promociones",
      image: "/api/placeholder/150/100"
    },
    {
      id: 23,
      name: "PROMO FRITOS 45",
      description: "9 rellenos salmón queso cebollín, 9 camarón palta, 9 pollo queso morrón, 9 kanikama palta, 9 choclo queso morrón",
      price: 26990,
      category: "promociones",
      image: "/api/placeholder/150/100"
    },
    {
      id: 24,
      name: "PROMO FRITOS 54",
      description: "54 bocados fritos rellenos mixtos: 9 salmón queso cebollín, 9 camarón queso morrón, 9 pollo queso choclo, 9 salmón palta, 9 kanikama palta, 9 queso palta verduras salteadas",
      price: 29990,
      category: "promociones",
      image: "/api/placeholder/150/100"
    },
    {
      id: 25,
      name: "PROMO FRITOS 63",
      description: "63 bocados fritos rellenos mixtos: 9 salmón queso cebollín, 9 kanikama palta, 9 pollo queso morrón, 9 camarón palta, 9 salmón queso cebollín, 9 pollo queso cebollín, 9 verduras queso palta",
      price: 31990,
      category: "promociones",
      image: "/api/placeholder/150/100"
    },
    {
      id: 26,
      name: "PROMO FRITOS 36 SOLO POLLO",
      description: "18 Fritos pollo queso cebollín, 9 fritos pollo palta, 9 pollo queso morrón",
      price: 24990,
      category: "promociones",
      image: "/api/placeholder/150/100"
    },
    {
      id: 27,
      name: "PROMO FRITOS 45 SOLO POLLO",
      description: "9 rellenos pollo queso cebollín, 18 pollo palta, 18 pollo queso morrón",
      price: 27990,
      category: "promociones",
      image: "/api/placeholder/150/100"
    }
  ];

  // Cargar datos desde la API
  useEffect(() => {
    const loadMenuItems = async () => {
      setLoading(true);
      try {
        // En un entorno real, aquí harías la llamada a tu API
        // const response = await fetch('http://localhost:3001/api/menu');
        // const data = await response.json();
        // setMenuItems(data.data);
        
        // Por ahora usamos datos de ejemplo
        await new Promise(resolve => setTimeout(resolve, 1000));
        setMenuItems(sampleMenuItems);
      } catch (error) {
        console.error('Error al cargar el menú:', error);
      } finally {
        setLoading(false);
      }
    };

    loadMenuItems();
  }, []);

  // Aplicar modo oscuro
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (item: MenuItem) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId: number) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId: number, quantity: number) => {
    if (quantity === 0) {
      removeFromCart(itemId);
    } else {
      setCart(cart.map(item => 
        item.id === itemId ? { ...item, quantity } : item
      ));
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0
    }).format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Cargando menú...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-40 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <div className="ml-3">
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">SushiKoi</h1>
                  <p className="text-xs text-gray-600 dark:text-gray-300">Av. capitán avalos 6130, Puerta sur.</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                title="Cambiar modo"
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
              
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <span>🛒</span>
                <span>Carrito</span>
                {getTotalItems() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
                    {getTotalItems()}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Información del restaurante */}
      <div className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex flex-wrap items-center justify-between text-sm text-gray-600 dark:text-gray-300">
            <div className="flex items-center space-x-4">
              <span>📍 Lunes 10:30am a 22:30pm, Martes 10:30am a 22:30pm</span>
              <span>📞 56932310875</span>
              <span>✉️ ventas.sushikoi@gmail.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>Nuestros canales de contacto:</span>
              <div className="flex space-x-2">
                <span className="text-green-500">📱</span>
                <span className="text-blue-500">📘</span>
                <span className="text-pink-500">📷</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Barra de búsqueda */}
      <div className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar productos por nombre"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-12 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">🔍</span>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto py-4 space-x-2 scrollbar-hide">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex-shrink-0 flex flex-col items-center p-3 rounded-lg text-xs font-medium transition-colors min-w-20 ${
                  selectedCategory === category.id
                    ? 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 border-2 border-red-500'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center mb-2">
                  <span className="text-red-500">{category.icon}</span>
                </div>
                <span className="text-center leading-tight">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          {categories.find(cat => cat.id === selectedCategory)?.name || 'Todos los productos'}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="h-48 bg-gradient-to-r from-red-400 to-orange-400 flex items-center justify-center">
                <span className="text-6xl">🍣</span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">{item.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">{item.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-red-500">
                    {formatPrice(item.price)}
                  </span>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors font-medium"
                  >
                    Agregar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">No se encontraron productos</p>
          </div>
        )}
      </main>

      {/* Cart Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full max-h-96 overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Carrito de Compras</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                ✕
              </button>
            </div>
            <div className="overflow-y-auto max-h-64 p-4">
              {cart.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-center">Tu carrito está vacío</p>
              ) : (
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between items-center">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 dark:text-white">{item.name}</h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{formatPrice(item.price)}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-500"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-gray-900 dark:text-white">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-500"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cart.length > 0 && (
              <div className="border-t dark:border-gray-700 p-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xl font-semibold text-gray-900 dark:text-white">
                    Total: {formatPrice(getTotalPrice())}
                  </span>
                </div>
                <button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-medium transition-colors">
                  Realizar Pedido
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SushiKoiApp;