'use client'

import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'

const DOGS = [
  {
    id: 1,
    name: 'Max',
    breed: 'Labrador Retriever',
    age: 2,
    description: 'Juguetón y cariñoso, ideal para familias',
    imageUrl: 'https://images.unsplash.com/photo-1568572933382-74d440642117?w=500&h=400&fit=crop'
  },
  {
    id: 2,
    name: 'Luna',
    breed: 'Pastor Alemán',
    age: 3,
    description: 'Inteligente y protectora, perfecta como compañera',
    imageUrl: 'https://images.unsplash.com/photo-1568393691622-c7ba131d63b4?w=500&h=400&fit=crop'
  },
  {
    id: 3,
    name: 'Buddy',
    breed: 'Golden Retriever',
    age: 1,
    description: 'Cachorro energético en busca de hogar',
    imageUrl: 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=500&h=400&fit=crop'
  },
  {
    id: 4,
    name: 'Bella',
    breed: 'Beagle',
    age: 4,
    description: 'Dulce y tranquila, perfecta para apartamentos',
    imageUrl: 'https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=500&h=400&fit=crop'
  },
  {
    id: 5,
    name: 'Rocky',
    breed: 'Bulldog Francés',
    age: 2,
    description: 'Divertido y sociable, ama a los niños',
    imageUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=500&h=400&fit=crop'
  },
  {
    id: 6,
    name: 'Coco',
    breed: 'Poodle',
    age: 3,
    description: 'Elegante e inteligente, fácil de entrenar',
    imageUrl: 'https://images.unsplash.com/photo-1523626797181-8c5ae80d40c2?w=500&h=400&fit=crop'
  }
]

export default function Home() {
  const [contactModal, setContactModal] = useState<{ show: boolean; dog: typeof DOGS[0] | null }>({
    show: false,
    dog: null
  })
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set())
  const [headerVisible, setHeaderVisible] = useState(false)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const headerObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setHeaderVisible(true)
        }
      })
    }, observerOptions)

    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = cardRefs.current.findIndex(ref => ref === entry.target)
          if (index !== -1) {
            setVisibleCards(prev => new Set(prev).add(index))
          }
        }
      })
    }, observerOptions)

    if (headerRef.current) {
      headerObserver.observe(headerRef.current)
    }

    cardRefs.current.forEach(ref => {
      if (ref) cardObserver.observe(ref)
    })

    return () => {
      headerObserver.disconnect()
      cardObserver.disconnect()
    }
  }, [])

  const handleContact = (dog: typeof DOGS[0]) => {
    setContactModal({ show: true, dog })
  }

  const closeModal = () => {
    setContactModal({ show: false, dog: null })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`¡Gracias por tu interés en adoptar a ${contactModal.dog?.name}! Te contactaremos pronto.`)
    closeModal()
  }

  return (
    <>
      <section 
        ref={headerRef}
        className={`mb-12 text-center transition-all duration-700 ${
          headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
        }`}
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Perritos en Adopción</h2>
        <p className="text-lg text-gray-600">Encuentra tu compañero perfecto y dale un hogar lleno de amor</p>
      </section>

      <main className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {DOGS.map((dog, index) => (
          <div 
            key={dog.id}
            ref={el => cardRefs.current[index] = el}
            className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-700 ${
              visibleCards.has(index) 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-12'
            }`}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <div className="relative h-64 w-full bg-gray-200 overflow-hidden group">
              <Image 
                src={dog.imageUrl} 
                alt={dog.name} 
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2 transition-colors hover:text-blue-600 duration-200">
                {dog.name}
              </h2>
              <div className="flex justify-between mb-4 gap-2">
                <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full transition-all duration-200 hover:bg-gray-200 hover:scale-105">
                  {dog.breed}
                </span>
                <span className="text-sm text-gray-600 bg-blue-100 px-3 py-1 rounded-full transition-all duration-200 hover:bg-blue-200 hover:scale-105">
                  {dog.age} {dog.age === 1 ? 'año' : 'años'}
                </span>
              </div>
              <p className="text-gray-500 mb-6 min-h-[48px]">{dog.description}</p>
              <button 
                onClick={() => handleContact(dog)}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 font-semibold shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:shadow-md"
              >
                Contactar para Adoptar
              </button>
            </div>
          </div>
        ))}
      </main>

      {/* Modal de Contacto */}
      {contactModal.show && contactModal.dog && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fadeIn" 
          onClick={closeModal}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-slideUp" 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800">Adoptar a {contactModal.dog.name}</h3>
              <button 
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700 text-3xl leading-none transition-all duration-200 hover:rotate-90 hover:scale-110"
              >
                &times;
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="group">
                <label className="block text-sm font-medium text-gray-700 mb-2 transition-colors group-focus-within:text-blue-600">
                  Nombre
                </label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                  placeholder="Tu nombre completo"
                />
              </div>
              
              <div className="group">
                <label className="block text-sm font-medium text-gray-700 mb-2 transition-colors group-focus-within:text-blue-600">
                  Email
                </label>
                <input 
                  type="email" 
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                  placeholder="tu@email.com"
                />
              </div>
              
              <div className="group">
                <label className="block text-sm font-medium text-gray-700 mb-2 transition-colors group-focus-within:text-blue-600">
                  Teléfono
                </label>
                <input 
                  type="tel" 
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                  placeholder="123-456-7890"
                />
              </div>
              
              <div className="group">
                <label className="block text-sm font-medium text-gray-700 mb-2 transition-colors group-focus-within:text-blue-600">
                  Mensaje
                </label>
                <textarea 
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                  placeholder="Cuéntanos por qué quieres adoptar a este perrito..."
                ></textarea>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-all duration-200 font-semibold hover:scale-105 active:scale-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-all duration-200 font-semibold shadow-md hover:shadow-lg hover:scale-105 active:scale-100"
                >
                  Enviar Solicitud
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
