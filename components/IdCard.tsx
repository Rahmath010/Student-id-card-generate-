import React from 'react';
import type { StudentData } from '../types';
import QrCodeGenerator from './QrCodeGenerator';

type CardStyle = 'modern' | 'classic' | 'minimalist';

interface IdCardProps {
  data: StudentData;
  showQrCode: boolean;
  generatedQrCodeUrl: string;
  orientation: 'vertical' | 'horizontal';
  cardStyle: CardStyle;
  qrCodeMode: 'generate' | 'upload';
}

const IdCard: React.FC<IdCardProps> = ({ 
  data, 
  showQrCode,
  generatedQrCodeUrl,
  orientation,
  cardStyle,
  qrCodeMode,
}) => {
  const {
    universityName,
    universityLogo,
    profilePicture,
    studentName,
    studentId,
    dateOfBirth,
    issueDate,
    fatherName,
    address,
    qrCodeLogo,
    uploadedQrCode,
  } = data;

  const styles: Record<CardStyle, any> = {
    modern: {
      container: "bg-gray-50 text-gray-900 rounded-2xl shadow-2xl",
      headerBar: "bg-gradient-to-r from-sky-500 to-indigo-600",
      profileRing: "bg-gradient-to-tr from-sky-400 to-indigo-500",
      qrCodeRing: "bg-gradient-to-br from-blue-400 to-orange-500",
      idText: "text-indigo-600",
      sectionBorder: "border-dashed border-gray-300",
      font: "font-sans",
      label: "text-gray-500 tracking-wider",
      value: "text-gray-800",
      universityName: "text-gray-800",
    },
    classic: {
      container: "bg-[#FDFBF5] text-[#3A3A3A] rounded-lg shadow-lg border-2 border-[#B8860B]",
      headerBar: "bg-[#000080]", // Navy
      profileRing: "border-4 border-[#B8860B]", // Gold
      qrCodeRing: "border-2 border-[#B8860B]",
      idText: "text-[#000080]",
      sectionBorder: "border-solid border-[#B8860B]",
      font: "font-serif",
      label: "text-[#6B4F4F] tracking-normal",
      value: "text-[#3A3A3A]",
      universityName: "text-[#000080]",
    },
    minimalist: {
      container: "bg-white text-gray-800 rounded-lg shadow-md border border-gray-200",
      headerBar: "bg-gray-800",
      profileRing: "border-2 border-gray-300",
      qrCodeRing: "border border-gray-300",
      idText: "text-gray-600",
      sectionBorder: "border-dashed border-gray-200",
      font: "font-sans",
      label: "text-gray-500 tracking-wider",
      value: "text-gray-800",
      universityName: "text-gray-800",
    }
  };

  const currentStyle = styles[cardStyle];

  const orientationClasses = orientation === 'vertical' 
    ? "w-80 h-[500px] flex-col" 
    : "w-[520px] h-80";
  
  const containerClasses = `relative p-6 flex overflow-hidden transform transition-all duration-300 hover:scale-105 ${currentStyle.container} ${currentStyle.font} ${orientationClasses}`;

  const renderBackgroundElements = () => {
    if (cardStyle === 'modern') {
      return (
        <>
          <div className="absolute -top-20 -left-20 w-56 h-56 bg-sky-100 rounded-full opacity-50 blur-xl"></div>
          <div className="absolute -bottom-20 -right-10 w-56 h-56 bg-indigo-100 rounded-full opacity-50 blur-xl"></div>
          <div 
            className="absolute inset-0 opacity-30" 
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.04) 1px, transparent 1px)',
              backgroundSize: '1.25rem 1.25rem',
              mixBlendMode: 'multiply'
            }}
          ></div>
        </>
      );
    }
    if (cardStyle === 'classic') {
       return (
         <div 
            className="absolute inset-0 opacity-5" 
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000080' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              mixBlendMode: 'multiply'
            }}
          ></div>
       )
    }
    return null;
  };
  
  const qrCodeContent = (
    <div className="w-full h-full bg-white rounded-lg p-1.5 flex items-center justify-center shadow-inner">
      {qrCodeMode === 'generate' ? (
        <QrCodeGenerator url={generatedQrCodeUrl} logo={qrCodeLogo} />
      ) : (
        uploadedQrCode ? (
          <img src={uploadedQrCode} alt="Uploaded QR Code" className="w-full h-full object-contain" />
        ) : (
          <div className="text-center text-xs text-gray-400 font-semibold p-2">
            Upload a QR Code image
          </div>
        )
      )}
    </div>
  );

  const VerticalLayout = () => (
    <div className="relative z-10 flex-grow flex flex-col">
      <header className="flex items-center justify-start gap-3 mb-4">
        <div className="w-16 h-16 bg-white/60 backdrop-blur-sm rounded-lg flex items-center justify-center border border-gray-200 shadow-sm flex-shrink-0">
          {universityLogo ? (
            <img src={universityLogo} alt="University Logo" className="max-w-full max-h-full object-contain p-1" />
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v11.494m-5.22-5.22h10.44M18 10.042A8.001 8.001 0 006 10.042m12 0a8.001 8.001 0 01-12 0" /></svg>
          )}
        </div>
        <h1 className={`text-left text-lg font-extrabold flex-1 leading-tight ${currentStyle.universityName}`}>{universityName}</h1>
      </header>

      <section className="flex flex-col items-center text-center">
        <div className={`w-32 h-32 rounded-full p-1.5 shadow-lg ${currentStyle.profileRing}`}>
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
            {profilePicture ? (
              <img src={profilePicture} alt="Student" className="w-full h-full object-cover" />
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            )}
          </div>
        </div>
        <h2 className="mt-3 text-2xl font-bold tracking-wide">{studentName}</h2>
        <p className={`mt-1 font-medium tracking-wider ${currentStyle.idText}`}>ID: {studentId}</p>

        <div className={`mt-4 text-xs text-left w-full grid ${showQrCode ? 'grid-cols-2' : 'grid-cols-1'} gap-4 items-start`}>
          <div className="space-y-2">
            <div>
                <p className={`font-bold ${currentStyle.label}`}>FATHER'S NAME</p>
                <p className={`font-medium ${currentStyle.value}`}>{fatherName}</p>
            </div>
            <div>
                <p className={`font-bold ${currentStyle.label}`}>DATE OF BIRTH</p>
                <p className={`font-medium ${currentStyle.value}`}>{dateOfBirth}</p>
            </div>
            <div>
                <p className={`font-bold ${currentStyle.label}`}>ISSUE DATE</p>
                <p className={`font-medium ${currentStyle.value}`}>{issueDate}</p>
            </div>
          </div>

          {showQrCode && (
            <div className="flex items-center justify-center">
              <div className={`w-32 h-32 rounded-xl p-1 shadow-xl ${currentStyle.qrCodeRing}`}>
                {qrCodeContent}
              </div>
            </div>
          )}
        </div>
      </section>

      <footer className={`mt-auto pt-4 border-t-2 ${currentStyle.sectionBorder}`}>
          <div className="w-full text-center text-xs">
              <div>
                  <p className={`font-bold ${currentStyle.label}`}>ADDRESS</p>
                  <p className={`font-medium break-words ${currentStyle.value}`}>{address}</p>
              </div>
          </div>
      </footer>
    </div>
  );
  
  const HorizontalLayout = () => (
    <div className="relative z-10 flex-grow grid grid-cols-5 gap-4">
      <div className={`col-span-2 flex flex-col items-center justify-center text-center border-r-2 pr-4 ${currentStyle.sectionBorder}`}>
        <div className={`w-28 h-28 rounded-full p-1.5 shadow-lg ${currentStyle.profileRing}`}>
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
            {profilePicture ? (
              <img src={profilePicture} alt="Student" className="w-full h-full object-cover" />
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            )}
          </div>
        </div>
        <h2 className="mt-3 text-2xl font-bold tracking-wide leading-tight">{studentName}</h2>
        <p className={`mt-1 font-medium tracking-wider ${currentStyle.idText}`}>ID: {studentId}</p>
      </div>

      <div className="col-span-3 flex flex-col">
        <header className="flex items-center justify-start gap-3 mb-3">
          <div className="w-12 h-12 bg-white/60 backdrop-blur-sm rounded-lg flex items-center justify-center border border-gray-200 shadow-sm flex-shrink-0">
            {universityLogo ? (
              <img src={universityLogo} alt="University Logo" className="max-w-full max-h-full object-contain p-1" />
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v11.494m-5.22-5.22h10.44M18 10.042A8.001 8.001 0 006 10.042m12 0a8.001 8.001 0 01-12 0" /></svg>
            )}
          </div>
          <h1 className={`text-left text-lg font-extrabold flex-1 leading-tight ${currentStyle.universityName}`}>{universityName}</h1>
        </header>

        <section className={`flex-grow text-xs text-left w-full grid ${showQrCode ? 'grid-cols-2' : 'grid-cols-1'} gap-x-4`}>
          <div className="space-y-1.5">
            <div>
              <p className={`font-bold ${currentStyle.label}`}>FATHER'S NAME</p>
              <p className={`font-medium ${currentStyle.value}`}>{fatherName}</p>
            </div>
            <div>
              <p className={`font-bold ${currentStyle.label}`}>DATE OF BIRTH</p>
              <p className={`font-medium ${currentStyle.value}`}>{dateOfBirth}</p>
            </div>
            <div>
              <p className={`font-bold ${currentStyle.label}`}>ISSUE DATE</p>
              <p className={`font-medium ${currentStyle.value}`}>{issueDate}</p>
            </div>
            <div className="pt-1">
                <p className={`font-bold ${currentStyle.label}`}>ADDRESS</p>
                <p className={`font-medium break-words ${currentStyle.value}`}>{address}</p>
            </div>
          </div>

          {showQrCode && (
            <div className="flex items-center justify-center">
              <div className={`w-32 h-32 rounded-xl p-1 shadow-xl ${currentStyle.qrCodeRing}`}>
                {qrCodeContent}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );

  return (
    <div className={containerClasses}>
      <div className={`absolute top-0 left-0 w-full h-2 ${currentStyle.headerBar}`}></div>
      {renderBackgroundElements()}
      {orientation === 'vertical' ? <VerticalLayout /> : <HorizontalLayout />}
    </div>
  );
};

export default IdCard;