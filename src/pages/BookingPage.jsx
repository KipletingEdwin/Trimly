
import { useState } from "react"
import { ServiceList } from "../features/booking/ServiceList";
import { BarberPicker } from "../features/booking/BarberPicker";
import { DatePicker } from "../features/booking/DatePicker";
import { TimePicker } from "../features/booking/TimePicker";

export const BookingPage = () => {

    const [step, setStep] = useState(1);
    const [selectedId, setSelectedId] = useState(null);
    const [barberId, setBarberId] = useState(null);
    const [selectedDay, setSelectedDay] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);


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
                    <BarberPicker selectedBarberId={barberId} onSelect={setBarberId}/> 
                    <DatePicker selectedDay={selectedDay} onSelect={setSelectedDay}/>
                    <TimePicker selectedTime={selectedTime} onSelect={setSelectedTime}/>
                    <button
                    type="button"
                    disabled={!barberId || !selectedDay || !selectedTime}
                    onClick={() => setStep(3)}
                    className="mt-6 w-full cursor-pointer bg-brass rounded-full py-4 font-bold text-ink disabled:cursor-not-allowed disabled:opacity-40 "
                    
                    >
                    Continue
                    </button>
                    </>
                )
            }
        </div>
    </main>
  )
}

//mt-6 w-full cursor-pointer rounded-full bg-brass py-4 font-bold text-ink disabled:cursor-not-allowed disabled:opacity-40



