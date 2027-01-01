import { services } from "../../data/service"


export const ServiceList = () => {
  return (
    <>
    <ul className="mt-6 space-y-3">
        {
            services.map((service) => {
                return (
                    <li key={service.id}>
                        <button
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
    <button>
        Continue
    </button>

    </>
  )
}
