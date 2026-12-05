const presetButtons = document.querySelectorAll('.tip-preset-btn');
        const customInput = document.getElementById('customTipAmount');
        const branchSelect = document.getElementById('tipBranch');
        const deptSelect = document.getElementById('tipDepartment');
        const guestInput = document.getElementById('guestName');
        const noteInput = document.getElementById('guestNote');
        const submitBtn = document.getElementById('submitTipBtn');

        const summaryBranch = document.getElementById('summaryBranch');
        const summaryDepartment = document.getElementById('summaryDepartment');
        const summaryGuest = document.getElementById('summaryGuest');
        const summaryAmount = document.getElementById('summaryAmount');

        const tipForm = document.getElementById('tipboxForm');
        const successBox = document.getElementById('tipSuccessAlert');
        const successMsg = document.getElementById('tipSuccessMessage');
        const gratitudeList = document.getElementById('gratitudeList');

        function updateSummary() {
            const amount = parseInt(customInput.value, 10) || 0;
            const guest = guestInput.value.trim() || 'Anonim Misafir';

            summaryBranch.textContent = branchSelect.value;
            summaryDepartment.textContent = deptSelect.value;
            summaryGuest.textContent = guest;
            summaryAmount.textContent = amount + ' ₺';
            submitBtn.textContent = `Bahşişi Gönder (${amount} ₺)`;
        }

        presetButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                presetButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                customInput.value = btn.dataset.amount;
                updateSummary();
            });
        });

        customInput.addEventListener('input', () => {
            presetButtons.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.amount === customInput.value);
            });
            updateSummary();
        });

        branchSelect.addEventListener('change', updateSummary);
        deptSelect.addEventListener('change', updateSummary);
        guestInput.addEventListener('input', updateSummary);

        tipForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const amount = parseInt(customInput.value, 10);

            if (!amount || amount < 10) {
                alert('Lütfen en az 10 ₺ bahşiş tutarı giriniz.');
                return;
            }

            const guest = guestInput.value.trim() || 'Anonim Misafir';
            const branchShort = branchSelect.value.replace(' Şubesi', '');
            const note = noteInput.value.trim();

            successMsg.textContent = `Sayın ${guest}, ${branchSelect.value} — ${deptSelect.value} için gönderdiğiniz ${amount} ₺ tutarındaki bahşişiniz başarıyla iletildi.`;
            successBox.hidden = false;

            if (note) {
                const newItem = document.createElement('article');
                newItem.className = 'gratitude-item';
                newItem.innerHTML = `
                    <div class="gratitude-header">
                        <strong>${guest}</strong>
                        <span class="badge badge-warning">${amount} ₺ · ${branchShort}</span>
                    </div>
                    <p>"${note}"</p>
                `;
                gratitudeList.prepend(newItem);
            }

            noteInput.value = '';
            successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }); 
