// Константы физических величин
const GRAVITY = 9.8; // ускорение свободного падения (м/с²)

// Данные о материалах
const MATERIALS = {
    ice: { name: 'Лёд', density: 917, color: '#e3f2fd', emoji: '🧊' },
    wood: { name: 'Дерево', density: 500, color: '#8d6e63', emoji: '🪵' },
    cork: { name: 'Пробка', density: 240, color: '#d7ccc8', emoji: '🪵' },
    plastic: { name: 'Пластик', density: 950, color: '#ff6b6b', emoji: '🔷' },
    aluminum: { name: 'Алюминий', density: 2700, color: '#90a4ae', emoji: '🔩' },
    iron: { name: 'Железо', density: 7870, color: '#546e7a', emoji: '⚙️' },
    lead: { name: 'Свинец', density: 11340, color: '#424242', emoji: '⚫' },
    glass: { name: 'Стекло', density: 2500, color: '#b0bec5', emoji: '🔲' },
    copper: { name: 'Медь', density: 8960, color: '#ff9800', emoji: '🟠' },
    gold: { name: 'Золото', density: 19300, color: '#ffd700', emoji: '✨' },
    custom: { name: 'Свой материал', density: 1000, color: '#667eea', emoji: '⚙️' }
};

// Элементы DOM
const waterTank = document.getElementById('waterTank');
const water = document.getElementById('water');
const waterSurface = document.getElementById('waterSurface');
const waterLevelMark = document.getElementById('waterLevelMark');
const object = document.getElementById('object');
const objectShape = document.getElementById('objectShape');
const personContainer = document.getElementById('personContainer');
const materialContainer = document.getElementById('materialContainer');
const materialShape = document.getElementById('materialShape');
const materialSubmerged = document.getElementById('materialSubmerged');
const personSvg = document.getElementById('personSvg');
const personSubmerged = document.getElementById('personSubmerged');
const objectSubmerged = document.getElementById('objectSubmerged');
const statusMessage = document.getElementById('statusMessage');
const forceArrowUp = document.getElementById('forceArrowUp');
const forceArrowDown = document.getElementById('forceArrowDown');
const submergedInfo = document.getElementById('submergedInfo');
const submergedPercent = document.getElementById('submergedPercent');

// Элементы управления
const liquidDensitySlider = document.getElementById('liquidDensity');
const liquidDensityInput = document.getElementById('liquidDensityInput');
const liquidDensityValue = document.getElementById('liquidDensityValue');

const bodyVolumeSlider = document.getElementById('bodyVolume');
const bodyVolumeInput = document.getElementById('bodyVolumeInput');
const bodyVolumeValue = document.getElementById('bodyVolumeValue');

const bodyMassSlider = document.getElementById('bodyMass');
const bodyMassInput = document.getElementById('bodyMassInput');
const bodyMassValue = document.getElementById('bodyMassValue');

const lungVolumeSlider = document.getElementById('lungVolume');
const lungVolumeInput = document.getElementById('lungVolumeInput');
const lungVolumeValue = document.getElementById('lungVolumeValue');

const waterTempSlider = document.getElementById('waterTemp');
const waterTempInput = document.getElementById('waterTempInput');
const waterTempValue = document.getElementById('waterTempValue');

const bodyFatSlider = document.getElementById('bodyFat');
const bodyFatInput = document.getElementById('bodyFatInput');
const bodyFatValue = document.getElementById('bodyFatValue');

const breathingModeSelect = document.getElementById('breathingMode');

// Элементы для предметов
const personBtn = document.getElementById('personBtn');
const materialBtn = document.getElementById('materialBtn');
const materialSelector = document.getElementById('materialSelector');
const materialSelect = document.getElementById('materialSelect');
const materialInfo = document.getElementById('materialInfo');
const personControls = document.getElementById('personControls');
const materialControls = document.getElementById('materialControls');
const materialDensitySlider = document.getElementById('materialDensity');
const materialDensityInput = document.getElementById('materialDensityInput');
const materialDensityValue = document.getElementById('materialDensityValue');
const materialVolumeSlider = document.getElementById('materialVolume');
const materialVolumeInput = document.getElementById('materialVolumeInput');
const materialVolumeValue = document.getElementById('materialVolumeValue');
const materialShapeSelect = document.getElementById('materialShapeSelect');

// Элементы отображения сил
const buoyantForceDisplay = document.getElementById('buoyantForce');
const gravityForceDisplay = document.getElementById('gravityForce');
const netForceDisplay = document.getElementById('netForce');
const bodyMassDisplay = document.getElementById('bodyMassDisplay');
const effectiveDensityDisplay = document.getElementById('effectiveDensityDisplay');
const lungVolumeDisplay = document.getElementById('lungVolumeDisplay');

// Параметры симуляции
let params = {
    objectType: 'person',      // тип объекта: 'person' или 'material'
    bodyDensity: 1000,         // плотность тела (кг/м³) - будет вычисляться
    liquidDensity: 1000,       // плотность жидкости (кг/м³)
    bodyVolume: 0.07,          // объём тела (м³) - средний для человека
    bodyMass: 70,              // масса тела (кг)
    lungVolume: 5,             // объём лёгких (л)
    waterTemp: 20,             // температура воды (°C)
    bodyFat: 15,               // процент жира (%)
    breathingMode: 'normal',   // режим дыхания
    materialType: 'plastic',   // тип материала
    materialDensity: 950,       // плотность материала (кг/м³)
    materialVolume: 0.001,     // объём материала (м³)
    materialShape: 'cube',      // форма материала: 'cube' или 'sphere'
    hasLoad: false,            // есть ли груз сверху
    loadMass: 1.0              // масса груза (кг)
};

// Константы для расчётов
const DENSITY_FAT = 900;      // плотность жира (кг/м³)
const DENSITY_MUSCLE = 1060;  // плотность мышц (кг/м³)
const DENSITY_BONE = 1900;    // плотность костей (кг/м³)
const DENSITY_AIR = 1.29;     // плотность воздуха (кг/м³)

// Инициализация
function initArchimedes() {
    // Проверка, что мы на странице Архимеда
    if (!document.getElementById('waterTank')) return;

    // Синхронизация слайдеров и полей ввода
    syncInputs(liquidDensitySlider, liquidDensityInput, liquidDensityValue, 'liquidDensity');
    syncInputs(bodyVolumeSlider, bodyVolumeInput, bodyVolumeValue, 'bodyVolume');
    syncInputs(bodyMassSlider, bodyMassInput, bodyMassValue, 'bodyMass');
    syncInputs(bodyMassSlider, bodyMassInput, bodyMassValue, 'bodyMass');
    syncInputs(lungVolumeSlider, lungVolumeInput, lungVolumeValue, 'lungVolume');

    // Load Controls
    const hasLoadToggle = document.getElementById('hasLoadToggle');
    const loadControls = document.getElementById('loadControls');
    const loadMassSlider = document.getElementById('loadMass');
    const loadMassInput = document.getElementById('loadMassInput');
    const loadMassValue = document.getElementById('loadMassValue');
    const topLoad = document.getElementById('topLoad');

    if (hasLoadToggle) {
        hasLoadToggle.addEventListener('change', (e) => {
            params.hasLoad = e.target.checked;
            loadControls.style.display = params.hasLoad ? 'block' : 'none';
            topLoad.style.display = params.hasLoad ? 'block' : 'none';
            updateSimulation();
        });
    }

    if (loadMassSlider) {
        syncInputs(loadMassSlider, loadMassInput, loadMassValue, 'loadMass');
    }

    syncInputs(waterTempSlider, waterTempInput, waterTempValue, 'waterTemp');
    syncInputs(bodyFatSlider, bodyFatInput, bodyFatValue, 'bodyFat');
    syncInputs(materialDensitySlider, materialDensityInput, materialDensityValue, 'materialDensity');
    syncInputs(materialVolumeSlider, materialVolumeInput, materialVolumeValue, 'materialVolume');

    // Автоматический пересчёт объёма при изменении массы
    bodyMassSlider.addEventListener('input', () => {
        // Приблизительный расчёт объёма на основе массы
        // Средняя плотность человеческого тела ~985-1000 кг/м³
        const estimatedVolume = params.bodyMass / 1000;
        if (estimatedVolume >= 0.05 && estimatedVolume <= 0.15) {
            params.bodyVolume = estimatedVolume;
            bodyVolumeSlider.value = estimatedVolume;
            bodyVolumeInput.value = estimatedVolume.toFixed(2);
            bodyVolumeValue.textContent = estimatedVolume.toFixed(2);
        }
    });

    // Обработчик режима дыхания
    breathingModeSelect.addEventListener('change', (e) => {
        params.breathingMode = e.target.value;
        updateLungVolume();
        if (e.target.value === 'exhale') {
            createBubbles();
        }
        updateSimulation();
    });

    // Обработчик выбора формы материала
    materialShapeSelect.addEventListener('change', (e) => {
        params.materialShape = e.target.value;
        updateMaterialShape();
        updateSimulation();
    });

    // Переключение между человеком и предметами
    if (personBtn) {
        personBtn.addEventListener('click', () => switchObjectType('person'));
    }
    if (materialBtn) {
        materialBtn.addEventListener('click', () => switchObjectType('material'));
    }

    // Выбор материала
    if (materialSelect) {
        materialSelect.addEventListener('change', (e) => {
            const materialType = e.target.value;
            params.materialType = materialType;
            if (materialType !== 'custom') {
                const material = MATERIALS[materialType];
                if (material) {
                    params.materialDensity = material.density;
                    materialDensitySlider.value = material.density;
                    materialDensityInput.value = material.density;
                    materialDensityValue.textContent = material.density;
                    updateMaterialAppearance(material);
                }
            }
            updateMaterialInfo();
            updateSimulation();
        });
    }

    // Периодическое создание пузырьков при выдохе
    setInterval(() => {
        if (params.breathingMode === 'exhale' && params.objectType === 'person' && personContainer) {
            createBubbles();
        }
    }, 3000);

    // Настройка быстрых кнопок примеров
    setupQuickButtons();
    setupMaterialQuickButtons();

    // Инициализация материала
    if (materialSelect) {
        materialSelect.value = params.materialType;
    }
    updateMaterialInfo();
    updateMaterialShape();
    if (params.materialType !== 'custom') {
        const material = MATERIALS[params.materialType];
        if (material) {
            updateMaterialAppearance(material);
        }
    }

    // Установка начального состояния (человек по умолчанию)
    switchObjectType('person');

    // Начальная симуляция
    updateSimulation();
}

// Переключение типа объекта
function switchObjectType(type) {
    params.objectType = type;

    if (type === 'person') {
        if (personBtn) personBtn.classList.add('active');
        if (materialBtn) materialBtn.classList.remove('active');
        if (personContainer) personContainer.style.display = 'block';
        if (materialContainer) materialContainer.style.display = 'none';
        if (personControls) personControls.style.display = 'grid';
        if (materialControls) materialControls.style.display = 'none';
        if (materialSelector) materialSelector.style.display = 'none';
        const personQuickExamples = document.getElementById('personQuickExamples');
        const materialQuickExamples = document.getElementById('materialQuickExamples');
        if (personQuickExamples) personQuickExamples.style.display = 'block';
        if (materialQuickExamples) materialQuickExamples.style.display = 'none';
    } else {
        if (personBtn) personBtn.classList.remove('active');
        if (materialBtn) materialBtn.classList.add('active');
        if (personContainer) personContainer.style.display = 'none';
        if (materialContainer) materialContainer.style.display = 'block';
        if (personControls) personControls.style.display = 'none';
        if (materialControls) materialControls.style.display = 'grid';
        if (materialSelector) materialSelector.style.display = 'block';
        const personQuickExamples = document.getElementById('personQuickExamples');
        const materialQuickExamples = document.getElementById('materialQuickExamples');
        if (personQuickExamples) personQuickExamples.style.display = 'none';
        if (materialQuickExamples) materialQuickExamples.style.display = 'block';
        updateMaterialInfo();
        updateMaterialShape();
    }

    updateSimulation();
}

// Обновление объёма лёгких в зависимости от режима дыхания
function updateLungVolume() {
    let lungVol = params.lungVolume;
    if (params.breathingMode === 'inhale') {
        lungVol = 6; // Максимальный вдох
    } else if (params.breathingMode === 'exhale') {
        lungVol = 1; // Максимальный выдох
    }
    // Обновление слайдера и поля ввода
    lungVolumeSlider.value = lungVol;
    lungVolumeInput.value = lungVol;
    lungVolumeValue.textContent = lungVol.toFixed(1);
    params.lungVolume = lungVol;
}

// Расчёт эффективной плотности тела с учётом всех факторов
function calculateEffectiveDensity() {
    // Расчёт объёма жира и мышц
    const fatMass = params.bodyMass * (params.bodyFat / 100);
    const muscleMass = params.bodyMass - fatMass;

    const fatVolume = fatMass / DENSITY_FAT;
    const muscleVolume = muscleMass / DENSITY_MUSCLE;

    // Объём лёгких в м³
    const lungVolumeM3 = params.lungVolume / 1000;

    // Эффективный объём тела (с учётом воздуха в лёгких)
    const effectiveVolume = params.bodyVolume + lungVolumeM3;

    // Эффективная масса (масса тела + масса воздуха в лёгких)
    const airMass = lungVolumeM3 * DENSITY_AIR;
    const effectiveMass = params.bodyMass + airMass;

    // Эффективная плотность
    const effectiveDensity = effectiveMass / effectiveVolume;

    return {
        effectiveDensity,
        effectiveVolume,
        effectiveMass
    };
}

// Расчёт плотности воды в зависимости от температуры
function calculateWaterDensity(temp) {
    // Формула для расчёта плотности воды при разных температурах
    // Приблизительная формула: ρ = 1000 - 0.0178 * (T - 4)²
    if (temp <= 4) {
        return 1000;
    }
    return 1000 - 0.0178 * Math.pow(temp - 4, 2);
}

// Обновление внешнего вида материала
function updateMaterialAppearance(material) {
    if (materialShape && material) {
        const gradient = material.color.includes('#')
            ? `linear-gradient(135deg, ${material.color} 0%, ${adjustColor(material.color, -20)} 100%)`
            : `linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)`;
        materialShape.style.background = gradient;
    }
}

// Обновление формы материала
function updateMaterialShape() {
    if (materialShape) {
        materialShape.className = 'material-shape ' + params.materialShape;
    }
}

// Обновление информации о материале
function updateMaterialInfo() {
    const material = MATERIALS[params.materialType];
    if (materialInfo && material) {
        materialInfo.innerHTML = `
            <strong>${material.emoji} ${material.name}</strong><br>
            Плотность: ${material.density} кг/м³<br>
            ${getMaterialDescription(params.materialType)}
        `;
    }
}

// Описание материала
function getMaterialDescription(type) {
    const descriptions = {
        ice: 'Лёд легче воды, поэтому айсберги плавают.',
        wood: 'Дерево обычно плавает в воде благодаря низкой плотности.',
        cork: 'Пробка имеет очень низкую плотность и всегда плавает.',
        plastic: 'Большинство пластиков плавают в воде.',
        aluminum: 'Алюминий тяжелее воды и будет тонуть.',
        iron: 'Железо значительно тяжелее воды и тонет.',
        lead: 'Свинец очень тяжёлый и быстро тонет.',
        glass: 'Стекло тяжелее воды и тонет.',
        copper: 'Медь тяжелее воды и тонет.',
        gold: 'Золото очень тяжёлое и быстро тонет.'
    };
    return descriptions[type] || '';
}

// Функция для изменения яркости цвета
function adjustColor(color, amount) {
    const usePound = color[0] === '#';
    const col = usePound ? color.slice(1) : color;
    const num = parseInt(col, 16);
    let r = (num >> 16) + amount;
    let g = (num >> 8 & 0x00FF) + amount;
    let b = (num & 0x0000FF) + amount;
    r = r > 255 ? 255 : r < 0 ? 0 : r;
    g = g > 255 ? 255 : g < 0 ? 0 : g;
    b = b > 255 ? 255 : b < 0 ? 0 : b;
    return (usePound ? '#' : '') + (r << 16 | g << 8 | b).toString(16).padStart(6, '0');
}

// Настройка быстрых кнопок для примеров
function setupQuickButtons() {
    const quickButtons = document.querySelectorAll('.quick-btn');
    quickButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Установка параметров из data-атрибутов
            if (button.dataset.mass) {
                params.bodyMass = parseFloat(button.dataset.mass);
                bodyMassSlider.value = params.bodyMass;
                bodyMassInput.value = params.bodyMass;
                bodyMassValue.textContent = params.bodyMass;
            }

            if (button.dataset.fat) {
                params.bodyFat = parseFloat(button.dataset.fat);
                bodyFatSlider.value = params.bodyFat;
                bodyFatInput.value = params.bodyFat;
                bodyFatValue.textContent = params.bodyFat;
            }

            if (button.dataset.lung) {
                params.lungVolume = parseFloat(button.dataset.lung);
                lungVolumeSlider.value = params.lungVolume;
                lungVolumeInput.value = params.lungVolume;
                lungVolumeValue.textContent = params.lungVolume.toFixed(1);
            }

            if (button.dataset.temp) {
                params.waterTemp = parseFloat(button.dataset.temp);
                waterTempSlider.value = params.waterTemp;
                waterTempInput.value = params.waterTemp;
                waterTempValue.textContent = params.waterTemp;
            }

            if (button.dataset.liquid) {
                params.liquidDensity = parseFloat(button.dataset.liquid);
                liquidDensitySlider.value = params.liquidDensity;
                liquidDensityInput.value = params.liquidDensity;
                liquidDensityValue.textContent = params.liquidDensity.toFixed(1);
            }

            // Автоматический пересчёт объёма
            const estimatedVolume = params.bodyMass / 1000;
            if (estimatedVolume >= 0.05 && estimatedVolume <= 0.15) {
                params.bodyVolume = estimatedVolume;
                bodyVolumeSlider.value = estimatedVolume;
                bodyVolumeInput.value = estimatedVolume.toFixed(2);
                bodyVolumeValue.textContent = estimatedVolume.toFixed(2);
            }

            // Обновление симуляции
            updateSimulation();
        });
    });
}

// Синхронизация слайдера и поля ввода
function syncInputs(slider, input, valueDisplay, paramName) {
    // Обновление при изменении слайдера
    slider.addEventListener('input', (e) => {
        const value = parseFloat(e.target.value);
        input.value = value;
        valueDisplay.textContent = value;
        params[paramName] = value;
        updateSimulation();
    });

    // Обновление при изменении поля ввода
    input.addEventListener('input', (e) => {
        let value = parseFloat(e.target.value);
        // Ограничение значений в допустимых пределах
        value = Math.max(parseFloat(slider.min), Math.min(parseFloat(slider.max), value));
        slider.value = value;
        input.value = value;
        valueDisplay.textContent = value;
        params[paramName] = value;
        updateSimulation();
    });
}

// Расчёт выталкивающей силы по закону Архимеда
// F = ρ · g · V
// где ρ - плотность жидкости, g - ускорение свободного падения, V - объём погружённой части
function calculateBuoyantForce(liquidDensity, volume) {
    return liquidDensity * GRAVITY * volume;
}

// Расчёт общей массы (тело + груз)
function calculateTotalMass(bodyMass) {
    return bodyMass + (params.hasLoad ? params.loadMass : 0);
}

// Расчёт силы тяжести
// F = m · g = ρ_тела · V · g
function calculateGravityForce(bodyDensity, volume) {
    const mass = bodyDensity * volume;
    return mass * GRAVITY;
}

// Определение объёма погружённой части тела с учетом груза
// s = V_sub / V_body = m_total / (rho_fluid * V_body)
function calculateSubmergedVolumeWithLoad(totalMass, liquidDensity, bodyVolume) {
    // Необходимый объем вытесненной воды для равновесия
    const requiredSubmergedVolume = totalMass / liquidDensity;

    // Ограничиваем объемом тела (макс погружение)
    if (requiredSubmergedVolume > bodyVolume) {
        return bodyVolume; // Тонет
    } else {
        return requiredSubmergedVolume; // Плавает
    }
}

// Обновление симуляции
function updateSimulation() {
    // Расчёт плотности воды в зависимости от температуры
    const waterDensity = calculateWaterDensity(params.waterTemp);
    params.liquidDensity = waterDensity;

    // Обновление отображения плотности жидкости
    liquidDensitySlider.value = waterDensity;
    liquidDensityInput.value = waterDensity.toFixed(1);
    liquidDensityValue.textContent = waterDensity.toFixed(1);

    let effectiveDensity, effectiveVolume, effectiveMass;

    if (params.objectType === 'person') {
        // Расчёт для человека
        const result = calculateEffectiveDensity();
        effectiveDensity = result.effectiveDensity;
        effectiveVolume = result.effectiveVolume;
        effectiveMass = result.effectiveMass;
        params.bodyDensity = effectiveDensity;

        // Обновление отображения параметров
        bodyMassDisplay.textContent = params.bodyMass.toFixed(1) + ' кг';
        effectiveDensityDisplay.textContent = effectiveDensity.toFixed(1) + ' кг/м³';
        lungVolumeDisplay.textContent = params.lungVolume.toFixed(1) + ' л';
    } else {
        // Расчёт для предмета
        effectiveDensity = params.materialDensity;
        effectiveVolume = params.materialVolume;
        effectiveMass = effectiveDensity * effectiveVolume;

        // Обновление отображения параметров
        bodyMassDisplay.textContent = effectiveMass.toFixed(3) + ' кг';
        effectiveDensityDisplay.textContent = effectiveDensity.toFixed(1) + ' кг/м³';
        lungVolumeDisplay.textContent = '-';
    }

    // Итоговая масса с учетом груза
    let totalMass = effectiveMass + (params.hasLoad ? params.loadMass : 0);

    // Расчёт объёма погружённой части (используем новую логику)
    const submergedVolume = calculateSubmergedVolumeWithLoad(
        totalMass,
        waterDensity,
        effectiveVolume
    );

    // Расчёт сил
    const buoyantForce = calculateBuoyantForce(waterDensity, submergedVolume);
    const gravityForce = totalMass * GRAVITY; // Общий вес
    const netForce = gravityForce - buoyantForce; // положительное значение - тонет, отрицательное - всплывает

    // Рассчитываем погружение (s) для статуса
    // s > 1 -> тонет, s <= 1 -> плавает
    const submergenceRatio = totalMass / (waterDensity * effectiveVolume);

    // Обновление отображения сил
    buoyantForceDisplay.textContent = buoyantForce.toFixed(2) + ' Н';
    gravityForceDisplay.textContent = gravityForce.toFixed(2) + ' Н';

    // Отображаем массу
    if (params.hasLoad) {
        bodyMassDisplay.innerHTML = `${params.bodyMass.toFixed(1)} + ${params.loadMass.toFixed(1)} = <b>${totalMass.toFixed(1)} кг</b>`;
    } else {
        bodyMassDisplay.textContent = effectiveMass.toFixed(3) + ' кг';
    }

    const netForceText = netForce > 0 ? '+' : '';
    netForceDisplay.textContent = netForceText + netForce.toFixed(2) + ' Н';
    netForceDisplay.style.color = netForce > 0 ? '#f44336' : netForce < 0 ? '#4caf50' : '#2196f3';

    // Определение состояния тела и обновление визуализации
    const tankHeight = waterTank.offsetHeight;
    const waterLevelRatio = 0.5;
    const waterLevel = tankHeight * waterLevelRatio;

    // Расчёт процента погружения
    const submergedPercentValue = (submergedVolume / effectiveVolume) * 100;
    submergedPercent.textContent = submergedPercentValue.toFixed(1) + '%';

    // Общая логика позиционирования для обоих типов
    const objectType = params.objectType;
    let objectHeight = 100; // default for material
    if (objectType === 'person') {
        objectHeight = personContainer ? personContainer.offsetHeight : 200;
    } else {
        objectHeight = materialContainer ? materialContainer.offsetHeight : 100;
    }

    if (submergenceRatio > 1.0) {
        const sinkingPosition = 5;
        updateObjectPosition(sinkingPosition, 'sinking', 100, objectType);
        updateStatus((objectType === 'person' ? 'Человек' : 'Предмет') + ' тонет', 'sinking');
        updateWaterLevel(waterLevelRatio);
        showForceArrow('down');
    } else if (submergenceRatio < 1.0) {
        // Плавает: верхняя грань на высоте H * (1-s) над водой? Нет.
        // Глубина погружения h_sub = s * H
        // Позиция дна объекта = waterLevel - h_sub
        const submergedHeight = (submergedVolume / effectiveVolume) * objectHeight;
        const floatingPosition = waterLevel - submergedHeight;

        updateObjectPosition(floatingPosition, 'floating', submergedPercentValue, objectType);
        updateStatus((objectType === 'person' ? 'Человек' : 'Предмет') + ' плавает', 'floating');
        updateWaterLevel(waterLevelRatio);
        showForceArrow('up');
    } else {
        // Нейтральная плавучесть или тонет, еле-еле
        updateObjectPosition(tankHeight - waterLevel - objectHeight, 'equilibrium', 100, objectType);
        updateStatus('Равновесие', 'equilibrium');
        updateWaterLevel(waterLevelRatio);
        hideForceArrows();
    }
}

// Обновление позиции объекта (человека или предмета)
function updateObjectPosition(bottomPosition, state, submergedPercent, type) {
    // Ограничение позиции в пределах контейнера
    const tankHeight = waterTank.offsetHeight;
    const objectHeight = type === 'person'
        ? (personContainer ? personContainer.offsetHeight : 200)
        : (materialContainer ? materialContainer.offsetHeight : 100);
    const minPosition = 0;
    const maxPosition = tankHeight - objectHeight;

    bottomPosition = Math.max(minPosition, Math.min(maxPosition, bottomPosition));

    object.style.bottom = bottomPosition + 'px';

    if (type === 'person') {
        // Обновление визуализации погруженной части человека
        if (personSubmerged) {
            personSubmerged.style.height = submergedPercent + '%';
        }

        // Обновление класса для анимации
        if (personContainer) {
            personContainer.className = 'person-container ' + state;
        }

        // Изменение цвета SVG в зависимости от состояния
        if (personSvg) {
            const bodyElements = personSvg.querySelectorAll('ellipse, circle');
            if (state === 'sinking') {
                bodyElements.forEach(el => {
                    if (el.getAttribute('fill') === '#4a90e2') {
                        el.setAttribute('fill', '#f44336');
                    }
                });
            } else if (state === 'floating') {
                bodyElements.forEach(el => {
                    if (el.getAttribute('fill') === '#4a90e2') {
                        el.setAttribute('fill', '#4caf50');
                    }
                });
            } else {
                bodyElements.forEach(el => {
                    if (el.getAttribute('fill') !== '#ffdbac') {
                        el.setAttribute('fill', '#4a90e2');
                    }
                });
            }
        }
    } else {
        // Обновление визуализации погруженной части предмета
        if (materialSubmerged) {
            materialSubmerged.style.height = submergedPercent + '%';
        }

        // Обновление класса для анимации
        if (materialContainer) {
            materialContainer.className = 'material-container ' + state;
        }

        // Изменение цвета предмета в зависимости от состояния
        if (materialShape) {
            const material = MATERIALS[params.materialType];
            let color = material ? material.color : '#ff6b6b';

            if (state === 'sinking') {
                color = '#f44336';
            } else if (state === 'floating') {
                color = '#4caf50';
            }

            const gradient = `linear-gradient(135deg, ${color} 0%, ${adjustColor(color, -20)} 100%)`;
            materialShape.style.background = gradient;
        }
    }

    // Обновление позиции тени
    const shadow = object.querySelector('.object-shadow');
    if (shadow) {
        shadow.style.bottom = (bottomPosition - 5) + 'px';
    }
}

// Обновление уровня воды
function updateWaterLevel(ratio) {
    const tankHeight = waterTank.offsetHeight;
    const waterHeight = tankHeight * ratio;
    water.style.height = waterHeight + 'px';

    // Обновление позиции маркера уровня воды
    waterLevelMark.style.bottom = (tankHeight - waterHeight) + 'px';
}

// Обновление статусного сообщения
function updateStatus(message, state) {
    statusMessage.textContent = message;
    statusMessage.className = 'status-message ' + state;
}

// Показать стрелку силы
function showForceArrow(direction) {
    const tankHeight = waterTank.offsetHeight;
    const objectBottom = parseFloat(object.style.bottom) || 0;
    const objectHeight = objectShape.offsetHeight;

    if (direction === 'up') {
        forceArrowUp.style.opacity = '1';
        forceArrowDown.style.opacity = '0';
        // Позиционирование стрелки над объектом (выталкивающая сила вверх)
        forceArrowUp.style.bottom = (tankHeight - objectBottom - objectHeight - 40) + 'px';
        forceArrowUp.style.display = 'block';
        forceArrowDown.style.display = 'none';
    } else {
        forceArrowUp.style.opacity = '0';
        forceArrowDown.style.opacity = '1';
        // Позиционирование стрелки под объектом (сила тяжести вниз)
        forceArrowDown.style.bottom = (tankHeight - objectBottom + 10) + 'px';
        forceArrowUp.style.display = 'none';
        forceArrowDown.style.display = 'block';
    }
}

// Скрыть стрелки сил
function hideForceArrows() {
    forceArrowUp.style.opacity = '0';
    forceArrowDown.style.opacity = '0';
    forceArrowUp.style.display = 'none';
    forceArrowDown.style.display = 'none';
}

// Настройка быстрых кнопок для материалов
function setupMaterialQuickButtons() {
    const materialQuickButtons = document.querySelectorAll('.quick-btn-material');
    materialQuickButtons.forEach(button => {
        button.addEventListener('click', () => {
            const materialType = button.dataset.material;
            if (materialType && MATERIALS[materialType]) {
                params.materialType = materialType;
                const material = MATERIALS[materialType];
                params.materialDensity = material.density;

                // Обновление выпадающего списка
                if (materialSelect) {
                    materialSelect.value = materialType;
                }

                // Обновление слайдеров
                materialDensitySlider.value = material.density;
                materialDensityInput.value = material.density;
                materialDensityValue.textContent = material.density;

                // Обновление внешнего вида
                updateMaterialAppearance(material);
                updateMaterialInfo();
                updateSimulation();
            }
        });
    });
}

// Создание пузырьков воздуха
function createBubbles() {
    const bubblesContainer = document.getElementById('bubblesContainer');
    if (!bubblesContainer || !personContainer) return;

    const personRect = personContainer.getBoundingClientRect();
    const tankRect = waterTank.getBoundingClientRect();
    const personLeft = personRect.left - tankRect.left;
    const personCenter = personLeft + personRect.width / 2;

    // Создание 3-5 пузырьков
    const bubbleCount = Math.floor(Math.random() * 3) + 3;
    for (let i = 0; i < bubbleCount; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.style.left = (personCenter + (Math.random() - 0.5) * 30) + 'px';
        bubble.style.animationDelay = (Math.random() * 0.5) + 's';
        bubble.style.width = (Math.random() * 5 + 5) + 'px';
        bubble.style.height = bubble.style.width;
        bubblesContainer.appendChild(bubble);

        // Удаление пузырька после анимации
        setTimeout(() => {
            if (bubble.parentNode) {
                bubble.parentNode.removeChild(bubble);
            }
        }, 3000);
    }
}

// Запуск при загрузке страницы
window.addEventListener('load', () => {
    const page = document.body.dataset.page;
    if (page === 'hooke') {
        if (typeof initHookePage === 'function') initHookePage();
    } else {
        if (typeof initArchimedes === 'function') initArchimedes();
    }
});

// Обновление при изменении размера окна (для адаптивности)
window.addEventListener('resize', () => {
    setTimeout(updateSimulation, 100);
});

// Calculator Logic
const calcDensity = document.getElementById('calcDensity');
const calcVolume = document.getElementById('calcVolume');
const calcBtn = document.getElementById('calcBtn');
const calcResult = document.getElementById('calcResult');

if (calcBtn) {
    calcBtn.addEventListener('click', () => {
        const rho = parseFloat(calcDensity.value) || 0;
        const v = parseFloat(calcVolume.value) || 0;
        const g = 9.8;
        const F = rho * g * v;
        calcResult.textContent = F.toFixed(1) + ' Н';
    });
}

// ------------------------------------------------------------------
// ЛОГИКА ЗАКОНА ГУКА (Hooke Page)
// ------------------------------------------------------------------

function initHookePage() {
    // --- 1. Элементы --- //
    const cvsScene = document.getElementById('sceneCanvas');
    const ctxScene = cvsScene.getContext('2d');
    const cvsYt = document.getElementById('graphYt');
    const ctxYt = cvsYt.getContext('2d');
    const cvsFy = document.getElementById('graphFy');
    const ctxFy = cvsFy.getContext('2d');

    // Controls
    const inpK = document.getElementById('inp-k');
    const inpM = document.getElementById('inp-m');
    const inpC = document.getElementById('inp-c');
    const inpA = document.getElementById('inp-a');
    const gravityCheck = document.getElementById('check-gravity');
    const inpV0 = document.getElementById('inp-v0');
    const btnStart = document.getElementById('btn-start');
    const btnReset = document.getElementById('btn-reset');
    const btnImpulse = document.getElementById('btn-impulse');

    // Ext Force
    const extForceCheck = document.getElementById('check-ext-force');
    const extForceDiv = document.getElementById('ext-force-controls');
    const inpF0 = document.getElementById('inp-f0');
    const inpFreq = document.getElementById('inp-freq');

    // --- 2. Состояние системы --- //
    let hkState = {
        running: false,
        dragging: false,
        t: 0,
        y: 0,      // смещение от равновесия (м)
        v: 0,      // скорость (м/с)
        a: 0,      // ускорение (м/с2)

        // Params
        k: 100,
        m: 1.0,
        c: 0.5,
        A: 0.20,
        useGravity: true,
        useExt: false,
        F0: 5,
        freq: 1.0,

        // Visuals
        historyY: [], // {t, y}
        maxTimeHistory: 10.0,

        // Drag helper
        dragStartY: 0
    };

    // Константы визуализации
    const DRAW = {
        anchorY: 50,
        scalePxPerM: 300, // 1 метр = 300 пикселей
        springRestLen: 120, // длина ненагруженной пружины (визуально)
        boxSize: 50
    };

    // --- 3. Инициализация UI --- //
    function syncUI() {
        // Event Listeners for Sliders
        const bind = (el, prop, labelId = null) => {
            if (!el) return;
            el.addEventListener('input', (e) => {
                hkState[prop] = parseFloat(e.target.value);
                if (labelId) document.getElementById(labelId).textContent = hkState[prop];

                // Если меняем A, и не запущено - сбросим в состояние A
                if (prop === 'A' && !hkState.running) {
                    reset();
                }
            });
        };

        bind(inpK, 'k', 'val-k');
        bind(inpM, 'm', 'val-m');
        bind(inpC, 'c', 'val-c');
        bind(inpA, 'A', 'val-a');
        bind(inpV0, null, 'val-v0'); // special handling needed? no, store in local var maybe

        bind(inpF0, 'F0', 'val-f0');
        bind(inpFreq, 'freq', 'val-freq');

        gravityCheck.addEventListener('change', (e) => {
            hkState.useGravity = e.target.checked;
        });

        extForceCheck.addEventListener('change', (e) => {
            hkState.useExt = e.target.checked;
            extForceDiv.style.opacity = hkState.useExt ? '1' : '0.5';
            extForceDiv.style.pointerEvents = hkState.useExt ? 'auto' : 'none'; // Fixed style property name
        });

        // Buttons
        btnStart.addEventListener('click', () => {
            if (hkState.running) {
                hkState.running = false;
                btnStart.textContent = "Старт";
                btnStart.style.background = "#4caf50";
            } else {
                if (hkState.t === 0 && Math.abs(hkState.y) < 0.001 && hkState.A > 0) {
                    // Первый запуск - ставим начальное отклонение
                    hkState.y = hkState.A;
                }
                hkState.running = true;
                btnStart.textContent = "Пауза";
                btnStart.style.background = "#ff9800";
            }
        });

        btnReset.addEventListener('click', reset);

        btnImpulse.addEventListener('click', () => {
            let v0 = parseFloat(inpV0.value);
            hkState.v += v0;
            if (!hkState.running) {
                hkState.running = true;
                btnStart.textContent = "Пауза";
                btnStart.style.background = "#ff9800";
            }
        });

        // Mouse Drag Interactions
        cvsScene.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mousemove', onMouseMove); // Window to catch outside canvas
        window.addEventListener('mouseup', onMouseUp);

        // Touch events
        cvsScene.addEventListener('touchstart', (e) => { onMouseDown(e.touches[0]); e.preventDefault(); }, { passive: false });
        window.addEventListener('touchmove', (e) => { onMouseMove(e.touches[0]); }, { passive: false });
        window.addEventListener('touchend', onMouseUp);

        // Initial Reset
        reset();
    }

    function reset() {
        hkState.running = false;
        hkState.t = 0;
        hkState.y = hkState.A; // Start at amplitude
        hkState.v = 0;
        hkState.a = 0;
        hkState.historyY = [];

        btnStart.textContent = "Старт";
        btnStart.style.background = "#4caf50";

        renderFrame();
    }

    // --- 4. Физика --- //
    const TIME_STEP = 0.016; // 60 FPS approx

    function updatePhysics(dt) {
        if (hkState.dragging) {
            hkState.v = 0;
            hkState.a = 0;
            return;
        }

        // 1. Forces
        // F_ideal = -k * y
        let Fmag = -hkState.k * hkState.y;

        // Damping: F_damp = -c * v
        let Fdamp = -hkState.c * hkState.v;

        // External: F_ext = F0 * sin(2*pi*f*t)
        let Fext = 0;
        if (hkState.useExt) {
            Fext = hkState.F0 * Math.sin(2 * Math.PI * hkState.freq * hkState.t);
        }

        // Total Force relative to Equilibrium
        let Ftotal = Fmag + Fdamp + Fext;

        // 2. Integration (Semi-Implicit Euler)
        hkState.a = Ftotal / hkState.m;
        hkState.v += hkState.a * dt;
        hkState.y += hkState.v * dt;

        // 3. Time
        hkState.t += dt;

        // 4. History check
        hkState.historyY.push({ t: hkState.t, y: hkState.y });
        // cleanup old history
        if (hkState.historyY.length > 0) {
            let limitT = hkState.t - hkState.maxTimeHistory;
            while (hkState.historyY.length > 0 && hkState.historyY[0].t < limitT) {
                hkState.historyY.shift();
            }
        }

        // 5. Bounds safety (to prevent explosion)
        if (Math.abs(hkState.y) > 2.0) {
            hkState.running = false; // Stop simulation if exploded
            alert("Система вышла за пределы устойчивости! Сброс.");
            reset();
        }
    }

    // --- 5. Отрисовка --- //

    // Wrapper for one frame
    function renderFrame() {
        drawScene();
        drawGraphYt();
        drawGraphFy();
        updateStats();
    }

    function drawScene() {
        if (!ctxScene) return;
        const w = cvsScene.width;
        const h = cvsScene.height;
        ctxScene.clearRect(0, 0, w, h);

        const cx = w / 2;

        let x_eq_real = hkState.useGravity ? (hkState.m * 9.8) / hkState.k : 0;
        let visualStretch = (x_eq_real + hkState.y) * DRAW.scalePxPerM;
        let currentLen = DRAW.springRestLen + visualStretch;
        let boxY = DRAW.anchorY + currentLen;

        // 1. Anchor
        ctxScene.fillStyle = "#444";
        ctxScene.fillRect(cx - 40, 0, 80, DRAW.anchorY);

        // 2. Spring
        let stepY = currentLen / 12;
        let springW = 20;
        ctxScene.beginPath();
        ctxScene.strokeStyle = "#555";
        ctxScene.lineWidth = 3;
        ctxScene.moveTo(cx, DRAW.anchorY);
        for (let i = 1; i <= 12; i++) {
            let ty = DRAW.anchorY + stepY * i;
            let tx = (i === 12) ? cx : (i % 2 === 1 ? cx + springW : cx - springW);
            ctxScene.lineTo(tx, ty);
        }
        ctxScene.stroke();

        // 3. Mass
        ctxScene.fillStyle = "#667eea";
        ctxScene.fillRect(cx - DRAW.boxSize / 2, boxY, DRAW.boxSize, DRAW.boxSize);

        // Text on box
        ctxScene.fillStyle = "white";
        ctxScene.textAlign = "center";
        ctxScene.font = "14px Arial";
        ctxScene.fillText(hkState.m.toFixed(1) + "kg", cx, boxY + 30);

        // 4. Ruler / Level markings
        let eqY = DRAW.anchorY + DRAW.springRestLen + x_eq_real * DRAW.scalePxPerM;

        ctxScene.beginPath();
        ctxScene.strokeStyle = "rgba(0,0,0,0.2)";
        ctxScene.setLineDash([5, 5]);
        ctxScene.moveTo(0, eqY);
        ctxScene.lineTo(w, eqY);
        ctxScene.stroke();
        ctxScene.setLineDash([]);

        ctxScene.fillStyle = "#aaa";
        ctxScene.fillText("Равновесие", 40, eqY - 5);

        // Store positions for Drag (hit area)
        hkState.hitArea = { x: cx - 25, y: boxY, w: 50, h: 50 };

        // Visual limits
        if (boxY > h - 10) {
            ctxScene.fillStyle = "rgba(255,0,0,0.2)";
            ctxScene.fillRect(0, h - 20, w, 20);
        }
    }

    function drawGraphYt() {
        if (!ctxYt) return;
        const w = cvsYt.width;
        const h = cvsYt.height;
        ctxYt.clearRect(0, 0, w, h);

        // Axis
        ctxYt.beginPath();
        ctxYt.strokeStyle = "#ccc";
        ctxYt.moveTo(0, h / 2);
        ctxYt.lineTo(w, h / 2);
        ctxYt.stroke();

        if (hkState.historyY.length < 2) return;

        let tEnd = hkState.t;
        let tStart = tEnd - hkState.maxTimeHistory;

        const mapX = (t) => ((t - tStart) / hkState.maxTimeHistory) * w;
        const mapY = (y) => h / 2 - (y * (h / 2) / 0.5); // 0.5m is absolute top/bottom

        ctxYt.beginPath();
        ctxYt.strokeStyle = "#2196f3";
        ctxYt.lineWidth = 2;

        let started = false;
        for (let i = 0; i < hkState.historyY.length; i++) {
            let p = hkState.historyY[i];
            if (p.t < tStart) continue; // Skip old points

            let px = mapX(p.t);
            let py = mapY(p.y);
            // Limit bounds drawing
            if (py < 0) py = 0; if (py > h) py = h;

            if (!started) { ctxYt.moveTo(px, py); started = true; }
            else ctxYt.lineTo(px, py);
        }
        ctxYt.stroke();
    }

    function drawGraphFy() {
        if (!ctxFy) return;
        const w = cvsFy.width;
        const h = cvsFy.height;
        ctxFy.clearRect(0, 0, w, h);

        const cx = w / 2;
        const cy = h / 2;

        // Axes
        ctxFy.beginPath();
        ctxFy.strokeStyle = "#ccc";
        ctxFy.moveTo(cx, 0);
        ctxFy.lineTo(cx, h);
        ctxFy.moveTo(0, cy);
        ctxFy.lineTo(w, cy);
        ctxFy.stroke();

        const scalePx = (w / 2) * 0.8 / 0.5; // 0.5m is graph edge
        let maxF = Math.max(hkState.k * 0.5, 10);
        const scalePy = (h / 2) * 0.8 / maxF;

        // Line F = -ky
        ctxFy.strokeStyle = "#999";
        ctxFy.setLineDash([2, 2]);
        ctxFy.beginPath();
        ctxFy.moveTo(cx + (-0.5) * scalePx, cy - (hkState.k * 0.5) * scalePy);
        ctxFy.lineTo(cx + (0.5) * scalePx, cy - (-hkState.k * 0.5) * scalePy);
        ctxFy.stroke();
        ctxFy.setLineDash([]);

        // Current Point
        let px = cx + hkState.y * scalePx;
        let Fs = -hkState.k * hkState.y;
        let py = cy - Fs * scalePy;

        ctxFy.beginPath();
        ctxFy.fillStyle = "#f44336";
        ctxFy.arc(px, py, 6, 0, Math.PI * 2);
        ctxFy.fill();

        // Label
        ctxFy.fillStyle = "#444";
        ctxFy.fillText(`F=${Fs.toFixed(1)}H`, px + 10, py);
    }

    function updateStats() {
        // y, v, a, F_s
        const elY = document.getElementById('stat-y');
        if (elY) elY.textContent = hkState.y.toFixed(3);

        const elV = document.getElementById('stat-v');
        if (elV) elV.textContent = hkState.v.toFixed(2);

        const elA = document.getElementById('stat-a');
        if (elA) elA.textContent = hkState.a.toFixed(2);

        // Forces
        let Fs = -hkState.k * hkState.y;
        const elFs = document.getElementById('stat-fs');
        if (elFs) elFs.textContent = Fs.toFixed(1);
    }

    // --- Interaction ---
    function onMouseDown(e) {
        const rect = cvsScene.getBoundingClientRect();
        const clientX = e.clientX || e.pageX;
        const clientY = e.clientY || e.pageY;

        const x = clientX - rect.left;
        const y = clientY - rect.top;

        // Check Hit
        if (hkState.hitArea &&
            x >= hkState.hitArea.x && x <= hkState.hitArea.x + hkState.hitArea.w &&
            y >= hkState.hitArea.y && y <= hkState.hitArea.y + hkState.hitArea.h) {

            hkState.dragging = true;
            hkState.dragOffsetY = y - (hkState.hitArea.y + hkState.hitArea.h / 2);
        }
    }

    function onMouseMove(e) {
        if (!hkState.dragging) return;

        const rect = cvsScene.getBoundingClientRect();
        const clientY = e.clientY || e.pageY;
        const y = clientY - rect.top;

        // Recalculate y based on mouse pos
        let targetBoxCenterY = y - hkState.dragOffsetY;
        let currentLen = targetBoxCenterY - DRAW.boxSize / 2 - DRAW.anchorY;
        let visualStretch = currentLen - DRAW.springRestLen;

        let x_eq_real = hkState.useGravity ? (hkState.m * 9.8) / hkState.k : 0;
        let newY = (visualStretch / DRAW.scalePxPerM) - x_eq_real;

        // Constraints
        if (newY > 0.6) newY = 0.6;
        if (newY < -0.6) newY = -0.6;

        hkState.y = newY;
        hkState.v = 0;

        renderFrame();
    }

    function onMouseUp() {
        if (hkState.dragging) {
            hkState.dragging = false;
        }
    }

    // --- Main Loop --- //
    function loop() {
        if (document.body.dataset.page !== 'hooke') return;

        if (hkState.running) {
            updatePhysics(TIME_STEP);
            renderFrame();
        } else if (!hkState.dragging) {
            // Maybe draw once every 10 frames if not running?
            // Or just let it sit.
        }

        requestAnimationFrame(loop);
    }

    // Start
    loop();
    syncUI();
}


