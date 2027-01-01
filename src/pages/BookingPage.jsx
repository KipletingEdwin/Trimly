
import { useState } from "react"
import { ServiceList } from "../features/booking/ServiceList";
import { BarberPicker } from "../features/booking/BarberPicker";

export const BookingPage = () => {

    const [step, setStep] = useState(1);
    const [selectedId, setSelectedId] = useState(null);
    const [barberId, setBarberId] = useState(null);


  return (
    <main className="mx-auto grid max-w-5xl items-start gap-8 p-6 lg:grid-cols-[1fr_320px]">
        <div>
            <h1 className="font-display text-3xl">Book your slot</h1>
            {
                step === 1 && (
                    <ServiceList
                    selectedId={selectedId}
                    onSelect={setSelectedId}
                    onContinue={() => setStep(2)}
                    />
                )
            }
            {
                step === 2 && (
                    <>
                    <p className="mt-6 text-muted">Pick a barber and time</p>
                    <BarberPicker
                    selectedBarberId={barberId} 
                    onSelect={setBarberId}
                    />
                    </>
                )
            }
        </div>
    </main>
  )
}




