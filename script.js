document.addEventListener('DOMContentLoaded', () => {
    const envelopeWrapper = document.querySelector('.envelope-wrapper');
    const letter = document.getElementById('letter');
    const closeButton = document.getElementById('close-button');
    const initialText = document.querySelector('.initial-text');
    const birthdayMessage = document.querySelector('.birthday-message');
    const envelopeFlap = document.getElementById('envelope-flap');

    let isEnvelopeOpen = false;
    let isLetterRevealed = false;

    // Zarf tıklandığında (açma işlevi) - Tüm zarf alanını kapsar
    envelopeWrapper.addEventListener('click', (event) => {
        // Tıklama hedefi kapat butonu DEĞİLSE devam et
        if (event.target.id !== 'close-button') {

            if (isEnvelopeOpen && !isLetterRevealed) {
                // Aşama 2: Mektup içeriğini göster ("Kağıda dokun" yazısına tıklama)
                letter.classList.add('revealed');
                initialText.style.opacity = '0';
                birthdayMessage.style.opacity = '1';
                isLetterRevealed = true;

            } else if (!isEnvelopeOpen) {
                // Aşama 1: Zarfı aç ve mektubu dışarı çıkar
                envelopeWrapper.classList.add('opened');
                isEnvelopeOpen = true;

                // Kapak açıldığı an, kalp ve yazıyı kalıcı olarak gizle
                const heart = envelopeFlap.querySelector('.heart');
                const openText = envelopeFlap.querySelector('.open-text');
                if (heart) heart.style.opacity = '0';
                if (openText) openText.style.opacity = '0';


                // Mektubun çıkması için gecikme (CSS animasyonu ile senkronize)
                setTimeout(() => {
                    letter.style.opacity = '1';
                    letter.style.transform = 'translateY(-5%)'; // Zarfın dışına kaydır
                    initialText.style.opacity = '1'; // "Kağıda dokun" yazısını göster
                }, 800);
            }
        }
    });

    // Kapat butonuna tıklandığında (SADECE BUTONU GİZLEME İŞLEVİ - ZARF AÇIK KALIR)
    closeButton.addEventListener('click', (event) => {
        event.stopPropagation();
        closeButton.style.display = 'none';
        // Zarf ve mektup olduğu gibi açık kalır.
    });
});