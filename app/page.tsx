import Image from 'next/image'

const DOGS = [
  {
    id: 1,
    name: 'Max',
    breed: 'Labrador Retriever',
    age: 2,
    description: 'Juguetón y cariñoso, ideal para familias',
    imageUrl: '/dogs/max.jpg'
  },
  {
    id: 2,
    name: 'Luna',
    breed: 'Pastor Alemán',
    age: 3,
    description: 'Inteligente y protectora, perfecta como compañera',
    imageUrl: '/dogs/luna.jpg'
  },
  {
    id: 3,
    name: 'Buddy',
    breed: 'Golden Retriever',
    age: 1,
    description: 'Cachorro energético en busca de hogar',
    imageUrl: '/dogs/buddy.jpg'
  }
]

export default function Home() {
  return (
    <main className="grid md:grid-cols-3 gap-8">
      {DOGS.map((dog) => (
        <div 
          key={dog.id} 
          className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all hover:scale-105"
        >
          <div className="relative h-64 w-full">
            <Image 
              src={dog.imageUrl} 
              alt={dog.name} 
              fill
              className="object-cover"
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gIoSUNDX1BST0ZJTEUAAQEAAAMYAAAAAAIAAABtbnRyUkdCIFhZWiAAAAAAAAAAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAAHRyWFlaAAABZAAAABRnWFlaAAABeAAAABRiWFlaAAABjAAAABRyVFJDAAABoAAAAChnVFJDAAABoAAAAChiVFJDAAABoAAAACh3dHB0AAAByAAAABRjcHJ0AAAB3AAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAFgAAAAcAHMAUgBHAEIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFhZWiAAAAAAAABvogAAOPUAAAOQWFlaIAAAAAAAAGKZAAC3hQAAGNpYWVogAAAAAAAAJKAAAA+EAAC2z3BhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABYWVogAAAAAAAA9tYAAQAAAADTLW1sdWMAAAAAAAAAAQAAAAxlblVTAAAAIAAAABwARwBvAG8AZwBsAGUAIABJAG4AYwAuACAAMgAwADEANv/bAEMAFA4PEg8NFBIQEhcVFBgeMiEeHBwZIS0iJyUxODg/PT01NUlHRkU4Ojo0YmZKTlNPc01NW1ZLSUxMRlZNUjhKSf/bAEMBFRcXHhoeNyEhNUxJRkxSTlFPT09OUUsWGBQWFRgVGCUeICEeJiUmLSoyMC0wMDY7NjVNTFpkZDwoMjxCTExFSf/CABEIAAUACAMBIgACEQEDEQH/xAAVAAEBAAAAAAAAAAAAAAAAAAAABf/AABQBAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhADEAAAAJ8H/8QAFQABAQAAAAAAAAAAAAAAAAAAARD/2gAIAQEAAQUCDP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQMBAT8Bf//EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQIBAT8Bf//EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEABj8Cf//EABcQAQADAAAAAAAAAAAAAAAAAAEQITH/2gAIAQEAAT8hg//aAAwDAQACEAMQAAABmf/EABcQAQADAAAAAAAAAAAAAAAAAAEQITH/2gAIAQEAAT8hg//aAAwDAQACEAMQAAABmf/aAAgBAQABPyEbf//Z"
            />
          </div>
          <div className="p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">{dog.name}</h2>
            <div className="flex justify-between mb-4">
              <span className="text-gray-600">{dog.breed}</span>
              <span className="text-gray-600">{dog.age} años</span>
            </div>
            <p className="text-gray-500 mb-4">{dog.description}</p>
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Quiero Adoptarlo
            </button>
          </div>
        </div>
      ))}
    </main>
  )
}