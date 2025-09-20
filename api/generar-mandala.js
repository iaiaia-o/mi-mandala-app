// Clase para generar números aleatorios a partir de una palabra (la semilla)
class SeededRandom {
    constructor(seed) {
        this.setSeed(seed);
    }
    setSeed(seed) {
        if (typeof seed === 'string') {
            this.seed = this.hashString(seed);
        } else {
            this.seed = seed;
        }
        this.current = this.seed;
    }
    hashString(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash);
    }
    random() {
        this.current = (this.current * 1664525 + 1013904223) % Math.pow(2, 32);
        return this.current / Math.pow(2, 32);
    }
}

// Clase que genera las formas y colores del mandala
class MandalaGenerator {
    constructor(seed, colors) {
        this.seed = seed;
        this.colors = colors;
        this.rng = new SeededRandom(seed);
        this.paths = [];
        this.pathColors = {};
        this.svgSize = 300;
        this.center = this.svgSize / 2;
    }
    generate() {
        this.paths = [];
        this.pathColors = {};
        const numLayers = 3 + Math.floor(this.rng.random() * 3);
        for (let layer = 0; layer < numLayers; layer++) {
            this.generateLayer(layer, numLayers);
        }
        return {
            paths: this.paths,
            colors: this.pathColors
        };
    }
    generateLayer(layerIndex, totalLayers) {
        const layerRadius = (this.svgSize * 0.35) * (1 - layerIndex * 0.15);
        const numShapes = 6 + Math.floor(this.rng.random() * 4);
        for (let i = 0; i < numShapes; i++) {
            const angle = (i / numShapes) * Math.PI * 2;
            const shape = this.generateExpressiveShape(layerRadius, angle, layerIndex);
            if (shape) {
                const pathId = `path-${layerIndex}-${i}`;
                this.paths.push({
                    id: pathId,
                    d: shape,
                    layer: layerIndex
                });
                const colorIndex = this.getColorForShape(layerIndex, i, numShapes);
                this.pathColors[pathId] = this.colors[colorIndex];
            }
        }
        if (layerIndex === totalLayers - 1) {
            for (let i = 0; i < 3; i++) {
                const angle = (i / 3) * Math.PI * 2;
                const centralShape = this.generateCentralShape(layerRadius * 0.3, angle);
                if (centralShape) {
                    const pathId = `central-${i}`;
                    this.paths.push({
                        id: pathId,
                        d: centralShape,
                        layer: layerIndex + 1
                    });
                    const colorIndex = Math.floor(this.rng.random() * this.colors.length);
                    this.pathColors[pathId] = this.colors[colorIndex];
                }
            }
        }
    }
    generateExpressiveShape(radius, baseAngle, layer) {
        const variations = 6 + Math.floor(this.rng.random() * 6);
        const points = [];
        for (let i = 0; i <= variations; i++) {
            const angle = baseAngle + (i / variations) * Math.PI * 1.2;
            const radiusVariation = 0.4 + this.rng.random() * 1.2;
            const currentRadius = radius * radiusVariation;
            const organicOffset = (this.rng.random() - 0.5) * radius * 0.6;
            const finalRadius = Math.max(20, currentRadius + organicOffset);
            const x = this.center + Math.cos(angle) * finalRadius;
            const y = this.center + Math.sin(angle) * finalRadius;
            points.push({ x, y });
        }
        if (points.length < 3) return null;
        let pathData = `M ${points[0].x} ${points[0].y}`;
        for (let i = 1; i < points.length - 1; i++) {
            const current = points[i];
            const next = points[i + 1];
            const cp1x = current.x + (this.rng.random() - 0.5) * 40;
            const cp1y = current.y + (this.rng.random() - 0.5) * 40;
            const cp2x = next.x + (this.rng.random() - 0.5) * 40;
            const cp2y = next.y + (this.rng.random() - 0.5) * 40;
            pathData += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${next.x} ${next.y}`;
        }
        const first = points[0];
        const last = points[points.length - 1];
        const cp1x = last.x + (this.rng.random() - 0.5) * 50;
        const cp1y = last.y + (this.rng.random() - 0.5) * 50;
        const cp2x = first.x + (this.rng.random() - 0.5) * 50;
        const cp2y = first.y + (this.rng.random() - 0.5) * 50;
        pathData += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${first.x} ${first.y} Z`;
        return pathData;
    }
    generateCentralShape(radius, baseAngle) {
        const variations = 4 + Math.floor(this.rng.random() * 4);
        const points = [];
        for (let i = 0; i <= variations; i++) {
            const angle = baseAngle + (i / variations) * Math.PI * 2;
            const radiusVariation = 0.6 + this.rng.random() * 0.8;
            const currentRadius = radius * radiusVariation;
            const organicOffset = (this.rng.random() - 0.5) * radius * 0.4;
            const finalRadius = Math.max(10, currentRadius + organicOffset);
            const x = this.center + Math.cos(angle) * finalRadius;
            const y = this.center + Math.sin(angle) * finalRadius;
            points.push({ x, y });
        }
        if (points.length < 3) return null;
        let pathData = `M ${points[0].x} ${points[0].y}`;
        for (let i = 1; i < points.length - 1; i++) {
            const current = points[i];
            const next = points[i + 1];
            const cp1x = current.x + (this.rng.random() - 0.5) * 30;
            const cp1y = current.y + (this.rng.random() - 0.5) * 30;
            const cp2x = next.x + (this.rng.random() - 0.5) * 30;
            const cp2y = next.y + (this.rng.random() - 0.5) * 30;
            pathData += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${next.x} ${next.y}`;
        }
        const first = points[0];
        const last = points[points.length - 1];
        const cp1x = last.x + (this.rng.random() - 0.5) * 30;
        const cp1y = last.y + (this.rng.random() - 0.5) * 30;
        const cp2x = first.x + (this.rng.random() - 0.5) * 30;
        const cp2y = first.y + (this.rng.random() - 0.5) * 30;
        pathData += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${first.x} ${first.y} Z`;
        return pathData;
    }
    getColorForShape(layer, shapeIndex, totalShapes) {
        const colorSeed = layer * 100 + shapeIndex;
        this.rng.setSeed(this.seed + colorSeed.toString());
        let colorWeights = [1, 1, 1, 1, 1];
        switch (layer) {
            case 0: colorWeights = [1.5, 1.2, 1.8, 1.0, 0.8]; break;
            case 1: colorWeights = [1.0, 1.5, 1.0, 1.3, 1.2]; break;
            case 2: colorWeights = [0.8, 1.0, 1.2, 1.5, 1.8]; break;
        }
        const totalWeight = colorWeights.reduce((sum, weight) => sum + weight, 0);
        let randomValue = this.rng.random() * totalWeight;
        for (let i = 0; i < colorWeights.length; i++) {
            randomValue -= colorWeights[i];
            if (randomValue <= 0) {
                return i;
            }
        }
        return 0;
    }
}

// Esta es la función mágica que Vercel ejecutará
export default function handler(request, response) {
  // 1. Recibimos la palabra y los colores que nos manda el "mensajero"
  const { word, colors } = request.body;

  // 2. Comprobamos que nos han enviado algo
  if (!word || !colors) {
    return response.status(400).json({ error: 'Falta la palabra o los colores' });
  }

  // 3. Creamos y generamos el mandala (¡la magia!)
  const generator = new MandalaGenerator(word, colors);
  const mandalaData = generator.generate();
  
  // 4. Enviamos el resultado de vuelta al navegador
  response.status(200).json(mandalaData);
}