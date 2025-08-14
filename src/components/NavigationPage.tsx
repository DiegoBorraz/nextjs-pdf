type INavigationPage = {
    currentPage: number
    totalPages: number
    onPrev: () => void
    onNext: () => void
}

const NavigationPage: React.FC<INavigationPage> = ({
    currentPage,
    totalPages,
    onPrev,
    onNext
}) => {
    return (
        <div className="flex justify-between items-center p-4  rounded-lg shadow-md">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-l" onClick={onPrev} disabled={currentPage <= 1}>
                Anterior
            </button>
            <span>
                Página {currentPage} de {totalPages}
            </span>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-r" onClick={onNext} disabled={currentPage >= totalPages}>
                Próxima
            </button>
        </div>
    )
}
export default NavigationPage;