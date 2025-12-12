import React, { useState } from 'react';
import { Calendar, Thermometer, UserCircle, ClipboardCheck, AlertTriangle, CheckCircle, Users, Activity } from 'lucide-react';

// Mock data for demonstration
const initialPatients = [
  { id: 1, name: "John Doe", room: 101, admissionDate: "2024-12-09", lastTemp: 38.5, lastTempTime: "08:00", daysSinceFever: 1, doctorVisit: false, status: "active" },
  { id: 2, name: "Jane Smith", room: 102, admissionDate: "2024-12-07", lastTemp: 37.2, lastTempTime: "09:15", daysSinceFever: 2, doctorVisit: true, status: "active" },
  { id: 3, name: "Bob Johnson", room: 103, admissionDate: "2024-12-08", lastTemp: 36.8, lastTempTime: "07:30", daysSinceFever: 3, doctorVisit: false, status: "ready_discharge" },
];

export default function QuarantineFacilityApp() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [userRole, setUserRole] = useState(null);
  const [patients, setPatients] = useState(initialPatients);
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Login screen
  if (!userRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
          <div className="text-center mb-8">
            <Activity className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Quarantine Facility</h1>
            <p className="text-gray-600">Management System</p>
          </div>
          
          <div className="space-y-4">
            <button
              onClick={() => setUserRole('nurse')}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 px-6 rounded-xl font-semibold flex items-center justify-center gap-3 transition-colors"
            >
              <UserCircle className="w-6 h-6" />
              Login as Nurse
            </button>
            
            <button
              onClick={() => setUserRole('doctor')}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-xl font-semibold flex items-center justify-center gap-3 transition-colors"
            >
              <ClipboardCheck className="w-6 h-6" />
              Login as Doctor
            </button>
            
            <button
              onClick={() => setUserRole('admin')}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 px-6 rounded-xl font-semibold flex items-center justify-center gap-3 transition-colors"
            >
              <Users className="w-6 h-6" />
              Login as Admin
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard view
  const DashboardView = () => {
    const activePatients = patients.filter(p => p.status === 'active').length;
    const readyForDischarge = patients.filter(p => p.status === 'ready_discharge').length;
    const needingDoctorVisit = patients.filter(p => p.status === 'active' && !p.doctorVisit).length;
    const occupancyRate = (patients.length / 74 * 100).toFixed(1);

    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Patients</p>
                <p className="text-3xl font-bold text-gray-800">{patients.length}</p>
              </div>
              <Users className="w-12 h-12 text-blue-500 opacity-50" />
            </div>
            <p className="text-xs text-gray-500 mt-2">Capacity: {occupancyRate}% (74 beds)</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Ready for Discharge</p>
                <p className="text-3xl font-bold text-gray-800">{readyForDischarge}</p>
              </div>
              <CheckCircle className="w-12 h-12 text-green-500 opacity-50" />
            </div>
            <p className="text-xs text-gray-500 mt-2">3 days fever-free</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Awaiting Doctor</p>
                <p className="text-3xl font-bold text-gray-800">{needingDoctorVisit}</p>
              </div>
              <AlertTriangle className="w-12 h-12 text-orange-500 opacity-50" />
            </div>
            <p className="text-xs text-gray-500 mt-2">Pending review</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-indigo-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Active Cases</p>
                <p className="text-3xl font-bold text-gray-800">{activePatients}</p>
              </div>
              <Activity className="w-12 h-12 text-indigo-500 opacity-50" />
            </div>
            <p className="text-xs text-gray-500 mt-2">Under treatment</p>
          </div>
        </div>

        {/* Patient List */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4">Patient Status</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2">
                  <th className="text-left py-3 px-2">Room</th>
                  <th className="text-left py-3 px-2">Patient</th>
                  <th className="text-left py-3 px-2">Last Temp</th>
                  <th className="text-left py-3 px-2">Days Fever-Free</th>
                  <th className="text-left py-3 px-2">Doctor Visit</th>
                  <th className="text-left py-3 px-2">Status</th>
                  <th className="text-left py-3 px-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {patients.map(patient => (
                  <tr key={patient.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-2 font-semibold">{patient.room}</td>
                    <td className="py-3 px-2">{patient.name}</td>
                    <td className="py-3 px-2">
                      <span className={`font-semibold ${patient.lastTemp > 37.5 ? 'text-red-600' : 'text-green-600'}`}>
                        {patient.lastTemp}°C
                      </span>
                      <span className="text-xs text-gray-500 ml-1">({patient.lastTempTime})</span>
                    </td>
                    <td className="py-3 px-2">
                      <span className={`px-2 py-1 rounded-full text-sm ${
                        patient.daysSinceFever >= 3 ? 'bg-green-100 text-green-800' :
                        patient.daysSinceFever >= 2 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {patient.daysSinceFever} days
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      {patient.doctorVisit ? 
                        <CheckCircle className="w-5 h-5 text-green-600" /> :
                        <AlertTriangle className="w-5 h-5 text-orange-600" />
                      }
                    </td>
                    <td className="py-3 px-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        patient.status === 'ready_discharge' ? 'bg-green-100 text-green-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {patient.status === 'ready_discharge' ? 'Ready' : 'Active'}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <button
                        onClick={() => {
                          setSelectedPatient(patient);
                          setCurrentView('patient-detail');
                        }}
                        className="text-indigo-600 hover:text-indigo-800 font-semibold text-sm"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // Temperature Recording View (Nurse)
  const TemperatureView = () => {
    const [selectedPatientId, setSelectedPatientId] = useState('');
    const [temperature, setTemperature] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);

    const handleRecordTemp = () => {
      if (!selectedPatientId || !temperature) {
        alert('Please select a patient and enter temperature');
        return;
      }

      const temp = parseFloat(temperature);
      const now = new Date();
      const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

      setPatients(patients.map(p => {
        if (p.id === parseInt(selectedPatientId)) {
          const newDaysSinceFever = temp > 37.5 ? 0 : p.daysSinceFever + 1;
          return {
            ...p,
            lastTemp: temp,
            lastTempTime: time,
            daysSinceFever: newDaysSinceFever,
            status: newDaysSinceFever >= 3 ? 'ready_discharge' : 'active'
          };
        }
        return p;
      }));

      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setSelectedPatientId('');
        setTemperature('');
      }, 2000);
    };

    return (
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Record Patient Temperature</h2>
        
        <div className="bg-white rounded-xl shadow-md p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Select Patient
            </label>
            <select
              value={selectedPatientId}
              onChange={(e) => setSelectedPatientId(e.target.value)}
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-indigo-500 focus:outline-none"
            >
              <option value="">Choose a patient...</option>
              {patients.map(p => (
                <option key={p.id} value={p.id}>
                  Room {p.room} - {p.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Temperature (°C)
            </label>
            <div className="relative">
              <Thermometer className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="number"
                step="0.1"
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
                placeholder="e.g., 37.5"
                className="w-full border-2 border-gray-300 rounded-lg pl-12 pr-4 py-3 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          {selectedPatientId && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-gray-700">
                <strong>Patient Info:</strong> {patients.find(p => p.id === parseInt(selectedPatientId))?.name}
              </p>
              <p className="text-sm text-gray-700">
                <strong>Current Status:</strong> {patients.find(p => p.id === parseInt(selectedPatientId))?.daysSinceFever} days fever-free
              </p>
            </div>
          )}

          <button
            onClick={handleRecordTemp}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <Thermometer className="w-5 h-5" />
            Record Temperature
          </button>

          {showSuccess && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <p className="text-green-800 font-semibold">Temperature recorded successfully!</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Doctor Review View
  const DoctorView = () => {
    const pendingPatients = patients.filter(p => !p.doctorVisit && p.status === 'active');

    const handleVisit = (patientId) => {
      setPatients(patients.map(p => 
        p.id === patientId ? { ...p, doctorVisit: true } : p
      ));
    };

    const handleDischarge = (patientId) => {
      if (window.confirm('Are you sure you want to discharge this patient?')) {
        setPatients(patients.filter(p => p.id !== patientId));
        alert('Patient discharged successfully!');
      }
    };

    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800">Doctor Review Queue</h2>
        
        <div className="grid gap-4">
          {pendingPatients.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-8 text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <p className="text-xl text-gray-600">All patients have been reviewed today!</p>
            </div>
          ) : (
            pendingPatients.map(patient => (
              <div key={patient.id} className="bg-white rounded-xl shadow-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{patient.name}</h3>
                    <p className="text-gray-600">Room {patient.room}</p>
                  </div>
                  <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-semibold">
                    Pending Review
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-600">Last Temperature</p>
                    <p className={`text-lg font-bold ${patient.lastTemp > 37.5 ? 'text-red-600' : 'text-green-600'}`}>
                      {patient.lastTemp}°C
                    </p>
                    <p className="text-xs text-gray-500">{patient.lastTempTime}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Days Fever-Free</p>
                    <p className="text-lg font-bold text-gray-800">{patient.daysSinceFever} days</p>
                    <p className="text-xs text-gray-500">
                      {patient.daysSinceFever >= 3 ? 'Eligible for discharge' : `${3 - patient.daysSinceFever} days remaining`}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleVisit(patient.id)}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors"
                  >
                    Mark as Reviewed
                  </button>
                  {patient.daysSinceFever >= 3 && (
                    <button
                      onClick={() => handleDischarge(patient.id)}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors"
                    >
                      Discharge Patient
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  // Patient Detail View
  const PatientDetailView = () => {
    if (!selectedPatient) return null;

    return (
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => setCurrentView('dashboard')}
          className="mb-4 text-indigo-600 hover:text-indigo-800 font-semibold"
        >
          ← Back to Dashboard
        </button>

        <div className="bg-white rounded-xl shadow-md p-6 space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">{selectedPatient.name}</h2>
              <p className="text-gray-600">Room {selectedPatient.room}</p>
            </div>
            <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
              selectedPatient.status === 'ready_discharge' ? 'bg-green-100 text-green-800' :
              'bg-blue-100 text-blue-800'
            }`}>
              {selectedPatient.status === 'ready_discharge' ? 'Ready for Discharge' : 'Under Treatment'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Admission Date</p>
              <p className="text-lg font-bold text-gray-800">{selectedPatient.admissionDate}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Last Temperature</p>
              <p className={`text-lg font-bold ${selectedPatient.lastTemp > 37.5 ? 'text-red-600' : 'text-green-600'}`}>
                {selectedPatient.lastTemp}°C
              </p>
              <p className="text-xs text-gray-500">{selectedPatient.lastTempTime}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Days Fever-Free</p>
              <p className="text-lg font-bold text-gray-800">{selectedPatient.daysSinceFever} days</p>
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="text-xl font-semibold mb-3">Treatment Status</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Doctor Visit Today</span>
                {selectedPatient.doctorVisit ? 
                  <CheckCircle className="w-6 h-6 text-green-600" /> :
                  <AlertTriangle className="w-6 h-6 text-orange-600" />
                }
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Discharge Eligible</span>
                {selectedPatient.daysSinceFever >= 3 ? 
                  <CheckCircle className="w-6 h-6 text-green-600" /> :
                  <span className="text-gray-600">{3 - selectedPatient.daysSinceFever} days remaining</span>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Activity className="w-8 h-8 text-indigo-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Quarantine Facility</h1>
              <p className="text-sm text-gray-600">
                Logged in as: <span className="font-semibold capitalize">{userRole}</span>
              </p>
            </div>
          </div>
          <button
            onClick={() => setUserRole(null)}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg font-semibold transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1">
            <button
              onClick={() => setCurrentView('dashboard')}
              className={`px-6 py-3 font-semibold transition-colors ${
                currentView === 'dashboard' 
                  ? 'border-b-2 border-indigo-600 text-indigo-600' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Dashboard
            </button>
            
            {(userRole === 'nurse' || userRole === 'admin') && (
              <button
                onClick={() => setCurrentView('temperature')}
                className={`px-6 py-3 font-semibold transition-colors ${
                  currentView === 'temperature' 
                    ? 'border-b-2 border-indigo-600 text-indigo-600' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Record Temperature
              </button>
            )}
            
            {(userRole === 'doctor' || userRole === 'admin') && (
              <button
                onClick={() => setCurrentView('doctor')}
                className={`px-6 py-3 font-semibold transition-colors ${
                  currentView === 'doctor' 
                    ? 'border-b-2 border-indigo-600 text-indigo-600' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Doctor Review
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {currentView === 'dashboard' && <DashboardView />}
        {currentView === 'temperature' && <TemperatureView />}
        {currentView === 'doctor' && <DoctorView />}
        {currentView === 'patient-detail' && <PatientDetailView />}
      </main>
    </div>
  );
}