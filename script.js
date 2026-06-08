function showCharacter(characterName) {
    const infoBox = document.getElementById('character-info');
    
    if (characterName === 'Antonija') {
        infoBox.innerHTML = "<strong>Antonija:</strong> Silmaču māju saimniece, lepna atraitne. Viņa meklē īstu laimi un beigās precas ar savu jaunības mīlestību Dūdaru.";
    } else if (characterName === 'Aleksis') {
        infoBox.innerHTML = "<strong>Aleksis un Elīna:</strong> Jauniešu pāris. Aleksis sākumā pakļaujas Antonijas gribai, bet Elīna ir uzticīga un sirsnīga meitene. Viņu mīlestība uzvar visas grūtības.";
    } else if (characterName === 'Vecenes') {
        infoBox.innerHTML = "<strong>Pindacīša, Bebene, Tomuļmāte:</strong> Trīs slavenās ciema vecenes un tenkotājas, kas lugai piešķir visvairāk komisma un jautrības.";
    } else if (characterName === 'Abrams') {
        infoBox.innerHTML = "<strong>Ābrams Vulfsons:</strong> Pauninieks (tirgotājs). Viņa tēls saistīts ar lugas smieklīgāko scēnu — krāsns sprādzienu, kad viņš nejauši uziet gaisā.";
    }
}