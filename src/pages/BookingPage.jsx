
import { useState } from "react"
import { ServiceList } from "../features/booking/ServiceList";

export const BookingPage = () => {

    const [step, setStep] = useState(1);
    const [selectedId, setSelectedId] = useState(null)


  return (
    <main className="bg-brass mx-auto grid max-w-5xl items-start gap-8 p-6">
        <div>
            <h1 className="font-display">Book your slot</h1>
            {
                step === 1 && (
                    <ServiceList
                    />
                )
            }
        </div>
    </main>
  )
}




