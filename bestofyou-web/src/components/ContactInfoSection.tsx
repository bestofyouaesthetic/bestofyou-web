import React from 'react';

interface ContactInfoProps {
  address: {
    name: string;
    street: string;
    city: string;
  };
  phone: string;
  email: string;
  hours: string[];
}

export default function ContactInfoSection({ address, phone, email, hours }: ContactInfoProps) {
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-serif font-light text-gray-800 mb-6">Kontaktinformationen</h2>

      <div className="space-y-6">
        {/* Address */}
        <div className="flex items-start space-x-4">
          <div className="w-6 h-6 bg-[#c7a97c] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">Adresse</h3>
            <p className="text-gray-600">
              {address.name}
              <br />
              {address.street}
              <br />
              {address.city}
            </p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-start space-x-4">
          <div className="w-6 h-6 bg-[#c7a97c] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">Telefon</h3>
            <p className="text-gray-600">{phone}</p>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-start space-x-4">
          <div className="w-6 h-6 bg-[#c7a97c] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">E-Mail</h3>
            <p className="text-gray-600">
              <a href={`mailto:${email}`} className="hover:text-[#c7a97c] transition-colors">
                {email}
              </a>
            </p>
          </div>
        </div>

        {/* Hours */}
        <div className="flex items-start space-x-4">
          <div className="w-6 h-6 bg-[#c7a97c] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">Öffnungszeiten</h3>
            <div className="text-gray-600 space-y-1">
              {hours.map((hour, index) => (
                <p key={index}>{hour}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
