import React, { useState, useEffect } from 'react';
import { CircleIcon, DownloadIcon } from './icons';

type Status = 'good' | 'bad' | 'neutral';

// Define the type for a saved data row
type SavedDataRow = {
  id: string;
  dateTime: string;
  pit: string;
  loader: string;
  jarak: string;
  jumlahHD: string;
  ctAktual: string;
  totalRitasi: string;
  prodLoader: string;
  prodHauler: string;
  matchFactor: string;
};

const Card: React.FC<{
    title: string;
    value: string;
    icon: React.ReactNode;
    status?: Status;
}> = ({ title, value, icon, status }) => {
    const parts = value.split(' ');
    const number = parts[0];
    const unit = parts.slice(1).join(' ');

    // Specifically reduce unit font size for productivity cards which have long units
    const isProductivityCard = title.includes('Productivity');
    const unitClassName = isProductivityCard
        ? "text-[8px] sm:text-[10px] font-normal text-amber-800 ml-1"
        : "text-[10px] sm:text-xs font-normal text-amber-800 ml-1";

    return (
        <div className="bg-white shadow-sm p-3 sm:p-4 rounded-lg border border-amber-200 flex items-center">
            <div className="p-2 sm:p-3 rounded-full bg-amber-500/10 mr-3 sm:mr-4">
                {icon}
            </div>
            <div className="flex-grow overflow-hidden">
                <p className="text-[11px] sm:text-xs text-amber-800 leading-tight">{title}</p>
                <div className="flex items-baseline gap-2">
                    <p className="text-base sm:text-lg font-bold text-slate-900 break-words">
                        <span>{number}</span>
                        {unit && <span className={unitClassName}>{unit}</span>}
                    </p>
                </div>
            </div>
        </div>
    );
};

const InputField: React.FC<{
    id: string;
    label: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    unit: string;
}> = ({ id, label, value, onChange, unit }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-amber-800 mb-2">{label}</label>
        <div className="relative">
            <input
                type="text"
                inputMode="decimal"
                id={id}
                name={id}
                value={value}
                onChange={onChange}
                className="w-full bg-white border border-amber-300 rounded-md py-2 pl-3 pr-16 text-slate-900 focus:ring-amber-500 focus:border-amber-500 transition appearance-none"
                placeholder="0"
                aria-label={label}
            />
            <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-amber-500 text-sm" aria-hidden="true">{unit}</span>
        </div>
    </div>
);

const planSpeedData = [
    { distance: 0.2, speed: 17.8 },
    { distance: 0.4, speed: 19 },
    { distance: 0.6, speed: 19.8 },
    { distance: 0.8, speed: 21.4 },
    { distance: 1.0, speed: 22.2 },
    { distance: 1.2, speed: 23.8 },
    { distance: 1.4, speed: 23.3 },
    { distance: 1.6, speed: 23.2 },
    { distance: 1.8, speed: 23.2 },
    { distance: 2.0, speed: 23.4 },
    { distance: 2.2, speed: 23.7 },
    { distance: 2.4, speed: 24 },
    { distance: 2.6, speed: 24.4 },
    { distance: 2.8, speed: 24.8 },
    { distance: 3.0, speed: 25.3 },
    { distance: 3.2, speed: 25.7 },
    { distance: 3.4, speed: 26.2 },
    { distance: 3.6, speed: 26.7 },
    { distance: 3.8, speed: 27.2 },
    { distance: 4.0, speed: 27.4 },
    { distance: 4.5, speed: 27.4 },
    { distance: 5.0, speed: 27.5 },
    { distance: 5.5, speed: 27.5 },
    { distance: 6.0, speed: 27.6 },
    { distance: 6.5, speed: 27.6 },
    { distance: 7.0, speed: 27.8 },
    { distance: 7.5, speed: 27.8 },
    { distance: 8.0, speed: 27.4 },
    { distance: 8.5, speed: 26.9 },
    { distance: 9.0, speed: 26.4 },
    { distance: 9.5, speed: 26 },
    { distance: 10.0, speed: 26 },
];

const getPlanSpeed = (distance: number): number => {
    if (distance <= 0) return 0;
    for (const item of planSpeedData) {
        if (distance <= item.distance) {
            return item.speed;
        }
    }
    // For distances greater than the max in our table, return the last speed
    if (planSpeedData.length > 0) {
        return planSpeedData[planSpeedData.length - 1].speed;
    }
    return 0;
};

const productivityConversionData = [
    { distance: 0.2, conversion: 2.160 }, { distance: 0.3, conversion: 1.830 },
    { distance: 0.4, conversion: 1.600 }, { distance: 0.5, conversion: 1.482 },
    { distance: 0.6, conversion: 1.320 }, { distance: 0.7, conversion: 1.231 },
    { distance: 0.8, conversion: 1.140 }, { distance: 0.9, conversion: 1.064 },
    { distance: 1.0, conversion: 1.000 }, { distance: 1.1, conversion: 0.945 },
    { distance: 1.2, conversion: 0.898 }, { distance: 1.3, conversion: 0.856 },
    { distance: 1.4, conversion: 0.820 }, { distance: 1.5, conversion: 0.787 },
    { distance: 1.6, conversion: 0.758 }, { distance: 1.7, conversion: 0.732 },
    { distance: 1.8, conversion: 0.708 }, { distance: 1.9, conversion: 0.687 },
    { distance: 2.0, conversion: 0.667 }, { distance: 2.1, conversion: 0.649 },
    { distance: 2.2, conversion: 0.632 }, { distance: 2.3, conversion: 0.617 },
    { distance: 2.4, conversion: 0.603 }, { distance: 2.5, conversion: 0.590 },
    { distance: 2.6, conversion: 0.578 }, { distance: 2.7, conversion: 0.566 },
    { distance: 2.8, conversion: 0.555 }, { distance: 2.9, conversion: 0.545 },
    { distance: 3.0, conversion: 0.536 }, { distance: 3.1, conversion: 0.527 },
    { distance: 3.2, conversion: 0.519 }, { distance: 3.3, conversion: 0.511 },
    { distance: 3.4, conversion: 0.504 }, { distance: 3.5, conversion: 0.497 },
    { distance: 3.6, conversion: 0.490 }, { distance: 3.7, conversion: 0.483 },
    { distance: 3.8, conversion: 0.477 }, { distance: 3.9, conversion: 0.469 },
    { distance: 4.0, conversion: 0.461 }, { distance: 4.1, conversion: 0.454 },
    { distance: 4.2, conversion: 0.447 }, { distance: 4.3, conversion: 0.440 },
    { distance: 4.4, conversion: 0.433 }, { distance: 4.5, conversion: 0.427 },
    { distance: 4.6, conversion: 0.420 }, { distance: 4.7, conversion: 0.412 },
    { distance: 4.8, conversion: 0.405 }, { distance: 4.9, conversion: 0.399 },
    { distance: 5.0, conversion: 0.392 }, { distance: 5.1, conversion: 0.386 },
    { distance: 5.2, conversion: 0.379 }, { distance: 5.3, conversion: 0.373 },
    { distance: 5.4, conversion: 0.368 }, { distance: 5.5, conversion: 0.362 },
    { distance: 5.6, conversion: 0.357 }, { distance: 5.7, conversion: 0.352 },
    { distance: 5.8, conversion: 0.347 }, { distance: 5.9, conversion: 0.342 },
    { distance: 6.0, conversion: 0.337 }, { distance: 6.1, conversion: 0.332 },
    { distance: 6.2, conversion: 0.328 }
];

const getProductivityConversion = (distance: number): number | null => {
    if (distance <= 0) return null;
    let bestMatch = null;
    for (const item of productivityConversionData) {
        if (distance >= item.distance) {
            bestMatch = item.conversion;
        } else {
            break;
        }
    }
    if (bestMatch === null && productivityConversionData.length > 0) {
        return productivityConversionData[0].conversion;
    }
    return bestMatch;
};


const calculatePlanCycleTime = (distance: number, loader: string): number => {
    if (distance <= 0 || !loader) return 0;
    const speed = getPlanSpeed(distance);
    if (speed === 0) return 0;

    let loadingFactor: number;
    if (['EX1827', 'EX1848'].includes(loader)) {
        loadingFactor = 2.6;
    } else if (['EX1873', 'EX1875'].includes(loader)) {
        loadingFactor = 2.4;
    } else if (['EX1237', 'EX1258'].includes(loader)) {
        loadingFactor = 3.5;
    } else {
        return 0; // Cannot calculate if loader is not recognized
    }

    // Formula: ((2 * Jarak) / Plan Speed by Jarak) * 60 + loadingFactor + 1.5
    return ((2 * distance) / speed) * 60 + loadingFactor + 1.5;
};

const CycleTime: React.FC = () => {
    const [dateTime, setDateTime] = useState('');
    const [selectedPit, setSelectedPit] = useState('Pit 13HW');
    const [selectedLoader, setSelectedLoader] = useState('');
    const [jarak, setJarak] = useState('');
    const [jumlahHD, setJumlahHD] = useState('');
    const [servingTime, setServingTime] = useState('');
    const [aktualCycleTime, setAktualCycleTime] = useState(''); // This is "Waktu Travel Bolak Balik"
    const [totalAktualCycleTime, setTotalAktualCycleTime] = useState<number | null>(null);
    const [planCycleTime, setPlanCycleTime] = useState<number | null>(null);
    const [potensialHangingActual, setPotensialHangingActual] = useState<number | null>(null);
    const [predictiveRitasi, setPredictiveRitasi] = useState<number | null>(null);
    const [mfMikro, setMfMikro] = useState<number | null>(null);
    const [predictiveProductivityLoader, setPredictiveProductivityLoader] = useState<number | null>(null);
    const [predictiveProductivityHauler, setPredictiveProductivityHauler] = useState<number | null>(null);
    const [savedData, setSavedData] = useState<SavedDataRow[]>([]);
    
    // Status states
    const [cycleTimeStatus, setCycleTimeStatus] = useState<Status>('neutral');
    const [servingTimeStatus, setServingTimeStatus] = useState<Status>('neutral');
    const [hangingStatus, setHangingStatus] = useState<Status>('neutral');
    const [ritasiStatus, setRitasiStatus] = useState<Status>('neutral');
    const [mfMikroStatus, setMfMikroStatus] = useState<Status>('neutral');
    const [loaderProductivityStatus, setLoaderProductivityStatus] = useState<Status>('neutral');
    const [haulerProductivityStatus, setHaulerProductivityStatus] = useState<Status>('neutral');

    const loaderOptions: { [key: string]: string[] } = {
        'Pit 13HW': ['EX1827', 'EX1848', 'EX1873', 'EX1875'],
        'Pit 24': ['EX1237', 'EX1258'],
    };

    useEffect(() => {
        const updateDateTime = () => {
            const now = new Date();
            const formattedDateTime = now.toLocaleString('id-ID', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            });
            setDateTime(formattedDateTime);
        };
        updateDateTime();
        const intervalId = setInterval(updateDateTime, 60000); // Update every minute
        return () => clearInterval(intervalId);
    }, []);

    useEffect(() => {
        setSelectedLoader('');
    }, [selectedPit]);

    const handleDecimalChange = (setter: React.Dispatch<React.SetStateAction<string>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const sanitized = value
            .replace(',', '.')
            .replace(/[^0-9.]/g, '')
            .replace(/(\..*)\./g, '$1');
        setter(sanitized);
    };
    
    const handleIntegerChange = (setter: React.Dispatch<React.SetStateAction<string>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setter(e.target.value.replace(/[^0-9]/g, ''));
    };

    useEffect(() => {
        const servTime = parseFloat(servingTime);
        const fdfTime = parseFloat(aktualCycleTime); // Waktu Travel Bolak Balik

        if (!isNaN(servTime) && servTime > 0 && !isNaN(fdfTime) && fdfTime > 0) {
            setTotalAktualCycleTime(servTime + fdfTime);
        } else {
            setTotalAktualCycleTime(null);
        }
    }, [servingTime, aktualCycleTime]);

    useEffect(() => {
        const distance = parseFloat(jarak);
        if (!isNaN(distance) && distance > 0 && selectedLoader) {
            setPlanCycleTime(calculatePlanCycleTime(distance, selectedLoader));
        } else {
            setPlanCycleTime(null);
        }
    }, [jarak, selectedLoader]);

    useEffect(() => {
        const actCycleTimeNum = totalAktualCycleTime;
        const hdCount = parseInt(jumlahHD, 10);
        const servTime = parseFloat(servingTime);

        if (
            actCycleTimeNum !== null && actCycleTimeNum > 0 &&
            !isNaN(hdCount) && hdCount > 0 &&
            !isNaN(servTime) && servTime > 0
        ) {
            const numerator = actCycleTimeNum - (hdCount * servTime);
            const hangingValue = numerator < 0 ? 0 : numerator / hdCount;
            setPotensialHangingActual(hangingValue);
            
            const calculatedMfMikro = (hdCount * servTime) / actCycleTimeNum;
            setMfMikro(calculatedMfMikro);

        } else {
            setPotensialHangingActual(null);
            setMfMikro(null);
        }
    }, [totalAktualCycleTime, jumlahHD, servingTime]);
    
    useEffect(() => {
        const servTime = parseFloat(servingTime);
        const potHanging = potensialHangingActual;

        if (!isNaN(servTime) && servTime > 0 && potHanging !== null) {
            const denominator = servTime + potHanging;
            if (denominator > 0) {
                const ritasi = 60 / denominator; // Calculate for one hour
                setPredictiveRitasi(ritasi);
            } else {
                 setPredictiveRitasi(null);
            }
        } else {
            setPredictiveRitasi(null);
        }
    }, [servingTime, potensialHangingActual]);

     useEffect(() => {
        if (predictiveRitasi !== null && predictiveRitasi > 0) {
            const loaderProductivity = predictiveRitasi * 41;
            setPredictiveProductivityLoader(loaderProductivity);
        } else {
            setPredictiveProductivityLoader(null);
        }
    }, [predictiveRitasi]);

    useEffect(() => {
        const ritasi = predictiveRitasi;
        const hdCount = parseInt(jumlahHD, 10);
        const distance = parseFloat(jarak);
        const conversion = getProductivityConversion(distance);

        if (ritasi !== null && ritasi > 0 && !isNaN(hdCount) && hdCount > 0 && conversion !== null && conversion > 0) {
            const haulerProductivity = (ritasi / hdCount * 41) / conversion;
            setPredictiveProductivityHauler(haulerProductivity);
        } else {
            setPredictiveProductivityHauler(null);
        }
    }, [predictiveRitasi, jumlahHD, jarak]);

    useEffect(() => {
        // Ritasi Status (Plan >= 14)
        let currentRitasiStatus: Status = 'neutral';
        if (predictiveRitasi !== null) {
            currentRitasiStatus = predictiveRitasi >= 14 ? 'good' : 'bad';
        }
        setRitasiStatus(currentRitasiStatus);
    
        // Cycle Time Status (Actual <= Plan)
        if (totalAktualCycleTime !== null && planCycleTime !== null) {
            setCycleTimeStatus(totalAktualCycleTime <= planCycleTime ? 'good' : 'bad');
        } else {
            setCycleTimeStatus('neutral');
        }
    
        // Serving Time Status (Actual <= 3.73)
        const servTime = parseFloat(servingTime);
        if (!isNaN(servTime)) {
            setServingTimeStatus(servTime <= 3.73 ? 'good' : 'bad');
        } else {
            setServingTimeStatus('neutral');
        }
    
        // Hanging/Waiting Status (Special Logic)
        if (currentRitasiStatus === 'good') {
            setHangingStatus('good');
        } else if (potensialHangingActual !== null) {
            setHangingStatus(potensialHangingActual <= 0.35 ? 'good' : 'bad');
        } else {
            setHangingStatus('neutral');
        }
        
        // MF Mikro Status (0.9 <= Actual <= 1.0)
        if (mfMikro !== null) {
            setMfMikroStatus(mfMikro >= 0.9 && mfMikro <= 1.0 ? 'good' : 'bad');
        } else {
            setMfMikroStatus('neutral');
        }
    
        // Loader Productivity Status (Actual >= 540)
        if (predictiveProductivityLoader !== null) {
            setLoaderProductivityStatus(predictiveProductivityLoader >= 540 ? 'good' : 'bad');
        } else {
            setLoaderProductivityStatus('neutral');
        }
    
        // Hauler Productivity Status (Actual >= 231)
        if (predictiveProductivityHauler !== null) {
            setHaulerProductivityStatus(predictiveProductivityHauler >= 231 ? 'good' : 'bad');
        } else {
            setHaulerProductivityStatus('neutral');
        }
    
    }, [
        totalAktualCycleTime, planCycleTime, servingTime, potensialHangingActual,
        predictiveRitasi, mfMikro, predictiveProductivityLoader, predictiveProductivityHauler
    ]);

    const handleSave = () => {
        const newData: SavedDataRow = {
            id: new Date().toISOString(), // Simple unique ID
            dateTime,
            pit: selectedPit,
            loader: selectedLoader,
            jarak: jarak || '-',
            jumlahHD: jumlahHD || '-',
            ctAktual: totalAktualCycleTime ? totalAktualCycleTime.toFixed(1) : '-',
            totalRitasi: predictiveRitasi ? predictiveRitasi.toFixed(1) : '-',
            prodLoader: predictiveProductivityLoader ? predictiveProductivityLoader.toFixed(1) : '-',
            prodHauler: predictiveProductivityHauler ? predictiveProductivityHauler.toFixed(1) : '-',
            matchFactor: mfMikro !== null ? mfMikro.toFixed(2) : '-',
        };
        
        setSavedData(prevData => [...prevData, newData]);

        // Clear input fields after saving
        setJarak('');
        setJumlahHD('');
        setServingTime('');
        setAktualCycleTime('');
    };

    const handleDownloadExcel = () => {
        if (savedData.length === 0) return;

        const headers = [
            "Waktu & Tanggal", "Lokasi Pit", "Unit Loader", "Jarak", "Jumlah HD",
            "CT Aktual", "Total Ritasi", "Prod. Loader", "Prod. Hauler", "Match Factor"
        ];
        
        const formatCsvCell = (value: string) => {
            const stringValue = String(value);
            if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
                return `"${stringValue.replace(/"/g, '""')}"`;
            }
            return stringValue;
        };

        const csvRows = [
            headers.join(','),
            ...savedData.map(row => [
                formatCsvCell(row.dateTime),
                formatCsvCell(row.pit),
                formatCsvCell(row.loader),
                formatCsvCell(row.jarak),
                formatCsvCell(row.jumlahHD),
                formatCsvCell(row.ctAktual),
                formatCsvCell(row.totalRitasi),
                formatCsvCell(row.prodLoader),
                formatCsvCell(row.prodHauler),
                formatCsvCell(row.matchFactor)
            ].join(','))
        ];

        const csvContent = '\uFEFF' + csvRows.join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', 'monitoring_productivity.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const isSaveDisabled = !jarak || !jumlahHD || !selectedLoader || !totalAktualCycleTime;

    return (
        <div className="animate-fade-in">
            <div className="max-w-4xl mx-auto space-y-8">
                <div className="bg-white shadow-md p-6 rounded-lg border border-amber-200">
                    <h2 className="text-xl font-semibold mb-6 text-slate-800">Input Data Aktual</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
                        {/* Row 1 */}
                        <div>
                            <label className="block text-sm font-medium text-amber-800 mb-2">Waktu dan Tanggal</label>
                            <input
                                type="text"
                                value={dateTime}
                                readOnly
                                className="w-full bg-amber-50 border border-amber-300 rounded-md py-2 px-3 text-slate-700 cursor-default"
                                aria-label="Waktu dan Tanggal"
                            />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-amber-800 mb-2">Lokasi Pit</label>
                            <div className="flex space-x-2 bg-amber-100 p-1 rounded-md">
                                {Object.keys(loaderOptions).map(pit => (
                                    <button
                                        key={pit}
                                        type="button"
                                        onClick={() => setSelectedPit(pit as 'Pit 13HW' | 'Pit 24')}
                                        className={`w-full py-1.5 text-sm font-semibold rounded-md transition-colors duration-200 ${
                                            selectedPit === pit
                                                ? 'bg-amber-500 text-white shadow-sm'
                                                : 'text-amber-700 hover:bg-amber-200'
                                        }`}
                                        aria-pressed={selectedPit === pit}
                                    >
                                        {pit}
                                    </button>
                                ))}
                            </div>
                        </div>
                        {/* Row 2 */}
                        <div className="sm:col-span-2">
                             <label htmlFor="unitLoader" className="block text-sm font-medium text-amber-800 mb-2">Unit Loader</label>
                             <select
                                id="unitLoader"
                                name="unitLoader"
                                value={selectedLoader}
                                onChange={(e) => setSelectedLoader(e.target.value)}
                                className="w-full bg-white border border-amber-300 rounded-md py-2 pl-3 pr-10 text-slate-900 focus:ring-amber-500 focus:border-amber-500 transition"
                                disabled={!selectedPit}
                                aria-label="Pilih Unit Loader"
                            >
                                <option value="">Pilih Unit Loader</option>
                                {(loaderOptions[selectedPit] || []).map(loader => (
                                    <option key={loader} value={loader}>{loader}</option>
                                ))}
                            </select>
                        </div>

                        {/* Divider */}
                        <div className="sm:col-span-2 border-t border-amber-200 my-2"></div>

                        {/* Row 3 & 4 */}
                        <InputField id="jarak" label="Jarak" value={jarak} onChange={handleDecimalChange(setJarak)} unit="km" />
                        <InputField id="jumlahHD" label="Jumlah HD" value={jumlahHD} onChange={handleIntegerChange(setJumlahHD)} unit="unit" />
                        <InputField id="servingTime" label="Loading Time" value={servingTime} onChange={handleDecimalChange(setServingTime)} unit="menit" />
                        <InputField id="aktualCycleTime" label="Waktu Travel Bolak Balik" value={aktualCycleTime} onChange={handleDecimalChange(setAktualCycleTime)} unit="menit" />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:gap-6">
                    <Card title="CT Plan" value={planCycleTime ? `${planCycleTime.toFixed(1)} Menit` : '-'} icon={<CircleIcon className="h-5 w-5 sm:h-6 sm:w-6 text-amber-400" />} />
                    <Card title="CT Aktual" value={totalAktualCycleTime ? `${totalAktualCycleTime.toFixed(1)} Menit` : '-'} icon={<CircleIcon className="h-5 w-5 sm:h-6 sm:w-6 text-amber-400" />} status={cycleTimeStatus} />
                    <Card title="Total Ritasi" value={predictiveRitasi ? `${predictiveRitasi.toFixed(1)} Rit` : '-'} icon={<CircleIcon className="h-5 w-5 sm:h-6 sm:w-6 text-sky-400" />} status={ritasiStatus} />
                    <Card title="Match Factor" value={mfMikro !== null ? mfMikro.toFixed(2) : '-'} icon={<CircleIcon className="h-5 w-5 sm:h-6 sm:w-6 text-teal-400" />} status={mfMikroStatus} />
                    <Card title="Productivity Loader" value={predictiveProductivityLoader !== null ? `${predictiveProductivityLoader.toFixed(1)}` : '-'} icon={<CircleIcon className="h-5 w-5 sm:h-6 sm:w-6 text-rose-400" />} status={loaderProductivityStatus} />
                    <Card title="Productivity Hauler" value={predictiveProductivityHauler !== null ? `${predictiveProductivityHauler.toFixed(1)}` : '-'} icon={<CircleIcon className="h-5 w-5 sm:h-6 sm:w-6 text-fuchsia-400" />} status={haulerProductivityStatus} />
                </div>

                <div className="flex justify-center">
                    <button
                        onClick={handleSave}
                        disabled={isSaveDisabled}
                        className="bg-amber-500 text-white font-bold py-2 px-6 rounded-lg shadow-md hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
                        aria-label="Save Data"
                    >
                        Save
                    </button>
                </div>

                {savedData.length > 0 && (
                    <div className="bg-white shadow-md p-6 rounded-lg border border-amber-200">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold text-slate-800">Data Tersimpan</h2>
                            <button
                                onClick={handleDownloadExcel}
                                disabled={savedData.length === 0}
                                className="bg-emerald-600 text-white font-bold py-2 px-4 rounded-lg shadow-md hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors text-sm flex items-center gap-2"
                                aria-label="Download Data as Excel"
                            >
                                <DownloadIcon className="h-4 w-4" />
                                <span>Download Excel</span>
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-slate-600">
                                <thead className="text-xs text-amber-800 uppercase bg-amber-50/60">
                                    <tr>
                                        <th scope="col" className="px-4 py-3 whitespace-nowrap">Waktu & Tanggal</th>
                                        <th scope="col" className="px-4 py-3">Lokasi Pit</th>
                                        <th scope="col" className="px-4 py-3">Unit Loader</th>
                                        <th scope="col" className="px-4 py-3">Jarak</th>
                                        <th scope="col" className="px-4 py-3">Jumlah HD</th>
                                        <th scope="col" className="px-4 py-3 whitespace-nowrap">CT Aktual</th>
                                        <th scope="col" className="px-4 py-3 whitespace-nowrap">Total Ritasi</th>
                                        <th scope="col" className="px-4 py-3 whitespace-nowrap">Prod. Loader</th>
                                        <th scope="col" className="px-4 py-3 whitespace-nowrap">Prod. Hauler</th>
                                        <th scope="col" className="px-4 py-3 whitespace-nowrap">Match Factor</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {savedData.map((row) => (
                                        <tr key={row.id} className="bg-white border-b border-amber-100 hover:bg-amber-50">
                                            <td className="px-4 py-4">{row.dateTime}</td>
                                            <td className="px-4 py-4">{row.pit}</td>
                                            <td className="px-4 py-4">{row.loader}</td>
                                            <td className="px-4 py-4">{row.jarak}</td>
                                            <td className="px-4 py-4">{row.jumlahHD}</td>
                                            <td className="px-4 py-4">{row.ctAktual}</td>
                                            <td className="px-4 py-4">{row.totalRitasi}</td>
                                            <td className="px-4 py-4">{row.prodLoader}</td>
                                            <td className="px-4 py-4">{row.prodHauler}</td>
                                            <td className="px-4 py-4">{row.matchFactor}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CycleTime;