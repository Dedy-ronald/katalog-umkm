import { useEffect, useRef, useState } from 'react'

function ProductCounter() {
    const [quantity, setQuantity] = useState<number>(1)
    const intervalRef = useRef<number | null>(null)
    const timeoutRef = useRef<number | null>(null)

    function handleIncrement() {
        // TODO 1: Tambahkan jumalh quantity sebanyak 1 menggunakan functional updater
        setQuantity((prev) => prev + 1)
    }

    function handleDecrement() {
        //TODO 2: Kurangi quantity sebanyak 1,tetapi cegah agar nilai tidak kurang dari 1
        setQuantity((prev) => (prev > 1 ? prev - 1 : 1))
    }

    function handleReset() {
        // TODO 3: Kembalikan nilai quantity ke angka 1
        setQuantity(1)
    }

    function stopHold() {
        if (timeoutRef.current !== null) {
            window.clearTimeout(timeoutRef.current)
            timeoutRef.current = null
        }
        if (intervalRef.current !== null) {
            window.clearInterval(intervalRef.current)
            intervalRef.current = null
        }
    }

    function startHold(action: () => void) {
        stopHold()

        // Jalankan sekali langsung saat ditekan
        action()

        // Tunggu 350ms sebelum mulai menambah/mengurangi otomatis
        timeoutRef.current = window.setTimeout(() => {
            intervalRef.current = window.setInterval(() => {
                action()
            }, 100) // Kecepatan pertambahan setiap 100ms
        }, 350)
    }

    // Bersihkan timer jika komponen di-unmount
    useEffect(() => {
        return () => stopHold()
    }, [])
    return (
        <div className="counter-box">
            <p>Jumlah Pesanan: <strong>{quantity}</strong></p>
            <div style={{ display: 'flex', gap: '8px' }}>
                <button
                    type="button"
                    onMouseDown={() => startHold(handleDecrement)}
                    onMouseUp={stopHold}
                    onMouseLeave={stopHold}
                    onTouchStart={() => startHold(handleDecrement)}
                    onTouchEnd={stopHold}
                >
                    -
                </button>
                <button
                    type="button"
                    onMouseDown={() => startHold(handleIncrement)}
                    onMouseUp={stopHold}
                    onMouseLeave={stopHold}
                    onTouchStart={() => startHold(handleIncrement)}
                    onTouchEnd={stopHold}
                >
                    +
                </button>
                <button type="button" onClick={handleReset}>Reset</button>
            </div>
        </div>
    )
}

export default ProductCounter