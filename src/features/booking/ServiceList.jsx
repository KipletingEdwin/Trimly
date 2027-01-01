

import { services } from "../../data/service"


export const ServiceList = ({ selectedId, onSelect, onContinue }) => {
    
  return (
    <>
    <ul className="mt-6 space-y-3">
        {
            services.map((service) => {
                const isSelected = service.id === selectedId

                return (
                    <li key={service.id}>
                        <button
                        type="button"
                        className={`flex w-full border bg-surface cursor-pointer items-center justify-between rounded-2xl p-4 text-left ${isSelected ? 'border-brass' : 'border-line'}`}
                        onClick={() => onSelect(service.id)}
                        >
                            <span>
                                <span>{service.name}</span> 
                                <span>{service.durationMinutes}</span>
                            </span>
                            <span>
                                { service.pricePence }
                            </span>
                        </button>
                    </li>
                )
            })
        }
    </ul>
    <button
    type="button"
    disabled={ selectedId === null }
    className="mt-6 w-full cursor-pointer rounded-full bg-brass py-4 font-bold text-ink disabled:cursor-not-allowed disabled:opacity-40"
    onClick={onContinue}
    >
        Continue
    </button>

    </>
  )
}


