import React, { Suspense, useState, useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { Howl } from 'howler';
// import './index.css'

const BaymaxModel = ({ morphTargetInfluences }) => {
  // IMPORTANT: Replace with the actual path to your Baymax.glb file
  const { scene } = useGLTF('./model/baymax.glb');

  useEffect(() => {
    if (scene) {
      scene.traverse((object) => {
        if (object.isMesh && object.morphTargetDictionary) {
          // This is a simplified approach. You will need to map the visemes
          // from your TTS to the morph target names of your specific model.
          // For example, viseme 'A' might map to a morph target named 'mouth_open_A'.
          // We are assuming a direct mapping for this example.
          if (morphTargetInfluences) {
            Object.keys(morphTargetInfluences).forEach((key, index) => {
              const influence = morphTargetInfluences[key];
              if (object.morphTargetInfluences) {
                object.morphTargetInfluences[index] = influence;
              }
            });
          }
        }
      });
    }
  }, [scene, morphTargetInfluences]);


  return <primitive object={scene} scale={1.5} position={[0, -1.5, 0]} />;
};

const App = () => {
  const [text, setText] = useState('');
  const [morphTargetInfluences, setMorphTargetInfluences] = useState({});
  const audioRef = useRef(null);

  const handleSend = async () => {
    if (!text) return;

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: text }),
      });

      let data = await response.json()
      console.log('data - ', data);


      const { responseText, audio } = data;
      console.log('all - ', data);

      const audioElement = new Audio(audio);
      audioElement.play();
      // Then animate Baymax using `visemes` timings

    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setText('')
    }
  };

  const animateVisemes = (visemes) => {
    const startTime = Date.now();

    const update = () => {
      const elapsedTime = (Date.now() - startTime) / 1000;
      let currentViseme = null;

      for (const viseme of visemes) {
        if (elapsedTime >= viseme.start && elapsedTime <= viseme.end) {
          currentViseme = viseme.viseme;
          break;
        }
      }

      if (currentViseme) {
        // Simplified mapping. You might need a more complex mapping.
        const newInfluences = {
          'mouthOpen': 0,
          'mouthSmile': 0,
          'jawOpen': 0,
        };
        newInfluences[currentViseme] = 1; // Assuming viseme names match morph targets
        setMorphTargetInfluences(newInfluences);
      }

      if (elapsedTime < visemes[visemes.length - 1].end) {
        requestAnimationFrame(update);
      } else {
        setMorphTargetInfluences({}); // Reset at the end
      }
    };

    update();
  };


  return (
    <div style={{ height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#f0f0f0' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Suspense fallback={null}>
          <BaymaxModel morphTargetInfluences={morphTargetInfluences} />
        </Suspense>
        <OrbitControls />
      </Canvas>
      <div style={{ padding: '20px', background: 'white', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message..."
          style={{ padding: '10px', marginRight: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <button onClick={handleSend} style={{ padding: '10px 20px', borderRadius: '5px', border: 'none', background: '#007bff', color: 'white', cursor: 'pointer' }}>
          Send
        </button>
      </div>
    </div>
  );
};

export default App;