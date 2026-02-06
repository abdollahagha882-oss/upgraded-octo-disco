let btn = document.getElementById('btn');
let inp = document.getElementById('inp');
let boxs = document.querySelectorAll('.box');
let drag = null;

// وظيفة الزر لإضافة عنصر جديد
btn.onclick = function() {
    if (inp.value != '') {
        let newP = document.createElement('p');
        newP.className = 'item';
        newP.draggable = true;
        newP.innerText = inp.value;

        // أحداث السحب للعنصر الجديد
        newP.addEventListener('dragstart', function() {
            drag = newP;
            this.style.opacity = '0.5';
        });

        newP.addEventListener('dragend', function() {
            drag = null;
            this.style.opacity = '1';
        });

        boxs[0].appendChild(newP); // إضافة للعنصر الأول
        inp.value = '';
    }
}

// برمجة الصناديق لاستقبال العناصر المسحوبة
boxs.forEach(box => {
    box.addEventListener('dragover', function(e) {
        e.preventDefault(); // ضروري للسماح بالإفلات
        this.style.background = '#d1caca';
    });

    box.addEventListener('dragleave', function() {
        this.style.background = '#e4dbdb';
    });

    box.addEventListener('drop', function() {
        if (drag) {
            this.appendChild(drag);
            this.style.background = '#e4dbdb';
        }
    });
});