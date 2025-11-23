$(document).ready(function() {
    let words = [
        { en: "apple", uk: "яблуко" },
        { en: "sun", uk: "сонце" },
        { en: "cat", uk: "кіт" },
        { en: "house", uk: "будинок" },
        { en: "book", uk: "книга" },
        { en: "water", uk: "вода" },
        { en: "friend", uk: "друг" },
        { en: "school", uk: "школа" },
        { en: "car", uk: "автомобіль" },
        { en: "tree", uk: "дерево" }
    ];
    
    let current = 0;
    let ok = 0;
    let bad = 0;
    
    const $word = $('#word');
    const $text = $('#text');
    const $btn = $('#btn');
    const $msg = $('#msg');
    const $count = $('#count');
    const $ok = $('#ok');
    const $bad = $('#bad');
    const $popup = $('#popup');
    const $resOk = $('#res-ok');
    const $resBad = $('#res-bad');
    const $proc = $('#proc');
    const $final = $('#final');
    const $again = $('#again');
    
    function start() {

        for (let i = words.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [words[i], words[j]] = [words[j], words[i]];
        }
        
        showWord();
    }
    
    function showWord() {
        if (current < words.length) {
            $word.text(words[current].en);
            $text.val('');
            $msg.text('').removeClass('good bad');
            $count.text(`${current + 1} з ${words.length}`);
            $text.focus();
        } else {
            showEnd();
        }
    }
    
    function check() {
        const user = $text.val().trim().toLowerCase();
        const correct = words[current].uk.toLowerCase();
        
        if (user === '') {
            $msg.text('Введіть переклад').addClass('bad');
            return;
        }
        
        if (user === correct) {
            $msg.text('Вірно!').addClass('good');
            ok++;
            $ok.text(ok);
        } else {
            $msg.text(`Правильно: ${words[current].uk}`).addClass('bad');
            bad++;
            $bad.text(bad);
        }
        
        current++;
        setTimeout(showWord, 1500);
    }
    
    function showEnd() {
        const percent = Math.round((ok / words.length) * 100);
        
        $resOk.text(ok);
        $resBad.text(bad);
        $proc.text(percent + '%');
        
        let message = '';
        let style = '';
        
        if (percent >= 90) {
            message = 'Відмінно!';
            style = 'great';
        } else if (percent >= 70) {
            message = 'Добре!';
            style = 'good';
        } else {
            message = 'Потрібно повторити';
            style = 'average';
        }
        
        $final.text(message).addClass(style);
        $popup.show();
    }
    
    function restart() {
        current = 0;
        ok = 0;
        bad = 0;
        $ok.text('0');
        $bad.text('0');
        $popup.hide();

        for (let i = words.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [words[i], words[j]] = [words[j], words[i]];
        }
        
        showWord();
    }

    $btn.on('click', check);
    
    $again.on('click', restart);

    start();
});