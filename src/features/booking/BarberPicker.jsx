
import { barbers } from "../../data/barbers"

export const BarberPicker = ({selectedBarberId, onSelect}) => {

  return (
    <div className="mt-4 grid grid-cols-2 gap-2">
        {
            barbers.map((barber) => {
                <button
                key={barber.id}
                type="button"
                onClick={() => onSelect(barber.id)}
                className={`cursor-pointer rounded-2xl border bg-surface p-4 font-bold ${barber.id === selectedBarberId ? 'border-brass' : 'border-line'}`}
                >
                    { barber.name }
                </button>
            })
        }
    </div>

  )
}

//  className={`cursor-pointer rounded-2xl border bg-surface p-4 font-bold ${ barber.id === selectedBarberId ? 'border-brass' : 'border-line' }`}
