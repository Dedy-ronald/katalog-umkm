export function formatMinOrder(amount: number): string {
    if (amount === 0) {
        return 'Tanpa minimal order';
    }

    const formattedNumber = new Intl.NumberFormat('id-ID').format(amount);
    return `Min. order Rp ${formattedNumber}`;
}