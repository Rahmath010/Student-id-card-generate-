import React, { useState, useRef } from 'react';
import type { StudentData } from './types';
import IdCard from './components/IdCard';
import ImageUploader from './components/ImageUploader';

declare var html2canvas: any;

const App: React.FC = () => {
  const [studentData, setStudentData] = useState<StudentData>({
    universityName: 'Metropolis University',
    universityLogo: null,
    profilePicture: null,
    studentName: 'Alex Doe',
    studentId: 'MU20241024',
    dateOfBirth: '2002-08-15',
    issueDate: new Date().toISOString().split('T')[0],
    fatherName: 'John Doe',
    address: '123 University Ave, Metropolis, 10101',
    qrCodeUrl: 'https://google.com',
    qrCodeLogo: null,
    uploadedQrCode: null,
  });
  
  const [showQrCode, setShowQrCode] = useState<boolean>(true);
  const [generatedQrCodeUrl, setGeneratedQrCodeUrl] = useState<string>(studentData.qrCodeUrl);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [orientation, setOrientation] = useState<'vertical' | 'horizontal'>('vertical');
  const [cardStyle, setCardStyle] = useState<'modern' | 'classic' | 'minimalist'>('modern');
  const [qrCodeMode, setQrCodeMode] = useState<'generate' | 'upload'>('generate');

  const idCardRef = useRef<HTMLDivElement>(null);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setStudentData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogoUpload = (dataUrl: string) => {
    setStudentData(prev => ({ ...prev, universityLogo: dataUrl }));
  };

  const handleProfilePictureUpload = (dataUrl: string) => {
    setStudentData(prev => ({ ...prev, profilePicture: dataUrl }));
  };

  const handleQrCodeLogoUpload = (dataUrl: string) => {
    setStudentData(prev => ({ ...prev, qrCodeLogo: dataUrl }));
  };

  const handleQrCodeUpload = (dataUrl: string) => {
    setStudentData(prev => ({ ...prev, uploadedQrCode: dataUrl }));
  };

  const handleGenerateQrCode = () => {
    setGeneratedQrCodeUrl(studentData.qrCodeUrl);
  };
  
  const handleDownload = () => {
    if (idCardRef.current && !isDownloading) {
      setIsDownloading(true);
      html2canvas(idCardRef.current, { 
        backgroundColor: null, // Renders transparent backgrounds correctly
        useCORS: true,
        scale: 2, // Increase scale for higher resolution image
      }).then((canvas) => {
        const link = document.createElement('a');
        link.download = 'student-id-card.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      }).finally(() => {
        setIsDownloading(false);
      });
    }
  };
  
  const handleToggleQrCode = () => {
    setShowQrCode(prev => !prev);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
      <header className="w-full max-w-5xl text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-500">Student ID Card Generator</h1>
        <p className="text-gray-400 mt-2 text-lg">Create your custom student ID in real-time.</p>
      </header>
      
      <main className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-lg">
           <div className="border-b-2 border-blue-500 pb-4 mb-6">
              <h2 className="text-2xl font-semibold mb-4">Customize Your ID</h2>
              <div className="flex justify-start items-center gap-x-6 gap-y-3 flex-wrap">
                  <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-300">Layout:</span>
                      <div className="flex space-x-1 bg-gray-700 p-1 rounded-lg">
                          <button
                              onClick={() => setOrientation('vertical')}
                              className={`px-3 py-1 text-sm font-semibold rounded-md transition ${orientation === 'vertical' ? 'bg-orange-600 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
                          >
                              Vertical
                          </button>
                          <button
                              onClick={() => setOrientation('horizontal')}
                              className={`px-3 py-1 text-sm font-semibold rounded-md transition ${orientation === 'horizontal' ? 'bg-orange-600 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
                          >
                              Horizontal
                          </button>
                      </div>
                  </div>
                  <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-300">Style:</span>
                      <div className="flex space-x-1 bg-gray-700 p-1 rounded-lg">
                          <button
                              onClick={() => setCardStyle('modern')}
                              className={`px-3 py-1 text-sm font-semibold rounded-md transition ${cardStyle === 'modern' ? 'bg-orange-600 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
                          >
                              Modern
                          </button>
                          <button
                              onClick={() => setCardStyle('classic')}
                              className={`px-3 py-1 text-sm font-semibold rounded-md transition ${cardStyle === 'classic' ? 'bg-orange-600 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
                          >
                              Classic
                          </button>
                          <button
                              onClick={() => setCardStyle('minimalist')}
                              className={`px-3 py-1 text-sm font-semibold rounded-md transition ${cardStyle === 'minimalist' ? 'bg-orange-600 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
                          >
                              Minimalist
                          </button>
                      </div>
                  </div>
              </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-200 mt-4 -mb-2">University &amp; Student Details</h3>
            <hr className="border-gray-700"/>
            <div>
              <label htmlFor="universityName" className="block text-sm font-medium text-gray-300 mb-1">University Name</label>
              <input
                type="text"
                name="universityName"
                id="universityName"
                value={studentData.universityName}
                onChange={handleTextChange}
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
              />
            </div>
            
            <ImageUploader label="University Logo" onImageUpload={handleLogoUpload} />
            <ImageUploader label="Profile Picture" onImageUpload={handleProfilePictureUpload} shape="circle" />

            <div>
              <label htmlFor="studentName" className="block text-sm font-medium text-gray-300 mb-1">Student Name</label>
              <input
                type="text"
                name="studentName"
                id="studentName"
                value={studentData.studentName}
                onChange={handleTextChange}
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
              />
            </div>
            <div>
              <label htmlFor="fatherName" className="block text-sm font-medium text-gray-300 mb-1">Father's Name</label>
              <input
                type="text"
                name="fatherName"
                id="fatherName"
                value={studentData.fatherName}
                onChange={handleTextChange}
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
              />
            </div>
            <div>
              <label htmlFor="studentId" className="block text-sm font-medium text-gray-300 mb-1">Student ID</label>
              <input
                type="text"
                name="studentId"
                id="studentId"
                value={studentData.studentId}
                onChange={handleTextChange}
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-300 mb-1">Date of Birth</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  id="dateOfBirth"
                  value={studentData.dateOfBirth}
                  onChange={handleTextChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                />
              </div>
              <div>
                <label htmlFor="issueDate" className="block text-sm font-medium text-gray-300 mb-1">Issue Date</label>
                <input
                  type="date"
                  name="issueDate"
                  id="issueDate"
                  value={studentData.issueDate}
                  onChange={handleTextChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                />
              </div>
            </div>
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-300 mb-1">Address</label>
              <input
                type="text"
                name="address"
                id="address"
                value={studentData.address}
                onChange={handleTextChange}
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
              />
            </div>
            <div className="pt-2">
                <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-gray-200">QR Code Settings</h3>
                    <label htmlFor="toggle-qrcode" className="inline-flex relative items-center cursor-pointer">
                        <input type="checkbox" checked={showQrCode} onChange={handleToggleQrCode} id="toggle-qrcode" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
                        <span className="ml-3 text-sm font-medium text-gray-300">{showQrCode ? 'On' : 'Off'}</span>
                    </label>
                </div>
                <hr className="border-gray-700 mt-2"/>
            </div>
            {showQrCode && (
              <div className="mt-4 space-y-4">
                <div className="flex space-x-1 bg-gray-700 p-1 rounded-lg">
                  <button
                    onClick={() => setQrCodeMode('generate')}
                    className={`w-full px-3 py-1 text-sm font-semibold rounded-md transition ${qrCodeMode === 'generate' ? 'bg-orange-600 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
                  >
                    Generate
                  </button>
                  <button
                    onClick={() => setQrCodeMode('upload')}
                    className={`w-full px-3 py-1 text-sm font-semibold rounded-md transition ${qrCodeMode === 'upload' ? 'bg-orange-600 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
                  >
                    Upload
                  </button>
                </div>

                {qrCodeMode === 'generate' && (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="qrCodeUrl" className="block text-sm font-medium text-gray-300 mb-1">Website URL for QR Code</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="url"
                          name="qrCodeUrl"
                          id="qrCodeUrl"
                          value={studentData.qrCodeUrl}
                          onChange={handleTextChange}
                          placeholder="https://example.com"
                          className="flex-grow bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                        />
                        <button
                          type="button"
                          onClick={handleGenerateQrCode}
                          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md transition flex-shrink-0"
                          aria-label="Generate QR Code"
                        >
                          Generate
                        </button>
                      </div>
                    </div>
                    <ImageUploader label="QR Code Center Logo (Optional)" onImageUpload={handleQrCodeLogoUpload} />
                  </div>
                )}
                
                {qrCodeMode === 'upload' && (
                  <div className="pt-2">
                    <ImageUploader label="Upload Your QR Code Image" onImageUpload={handleQrCodeUpload} />
                  </div>
                )}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={handleDownload}
            disabled={isDownloading}
            className="w-full mt-8 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-4 rounded-md transition-transform transform hover:scale-105 flex items-center justify-center gap-2 disabled:bg-orange-400 disabled:cursor-not-allowed"
            aria-label="Download ID Card as PNG"
          >
            {isDownloading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Downloading...</span>
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                <span>Download ID Card</span>
              </>
            )}
          </button>
        </div>

        <div className="flex items-center justify-center">
          <div ref={idCardRef}>
            <IdCard 
              data={studentData} 
              showQrCode={showQrCode}
              generatedQrCodeUrl={generatedQrCodeUrl}
              orientation={orientation}
              cardStyle={cardStyle}
              qrCodeMode={qrCodeMode}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;