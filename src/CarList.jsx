export default function CarList({cars}) {
    return (
        <>
        <h5>참가자 명단</h5>
        <p>
            {cars && cars.map((car) => 
                <li key={car.entryNumber}>{car.entryNumber}번 참가자 - {car.name}</li>
            )}
        </p>
        </>
    );
}