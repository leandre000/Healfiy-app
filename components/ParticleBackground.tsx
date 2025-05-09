import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, StyleSheet, View } from "react-native";

interface Particle {
  x: Animated.Value;
  y: Animated.Value;
  size: number;
  speed: number;
}

const { width, height } = Dimensions.get("window");

export const ParticleBackground: React.FC = () => {
  const particles = useRef<Particle[]>([]);
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    // Create particles
    for (let i = 0; i < 20; i++) {
      particles.current.push({
        x: new Animated.Value(Math.random() * width),
        y: new Animated.Value(Math.random() * height),
        size: Math.random() * 4 + 2,
        speed: Math.random() * 2 + 1,
      });
    }

    // Start animation
    const animate = () => {
      const animations = particles.current.map((particle) => {
        const newX = Math.random() * width;
        const newY = Math.random() * height;
        const duration = 10000 + Math.random() * 5000;

        return Animated.parallel([
          Animated.timing(particle.x, {
            toValue: newX,
            duration,
            useNativeDriver: true,
          }),
          Animated.timing(particle.y, {
            toValue: newY,
            duration,
            useNativeDriver: true,
          }),
        ]);
      });

      animationRef.current = Animated.parallel(animations);
      animationRef.current.start(() => animate());
    };

    animate();

    return () => {
      if (animationRef.current) {
        animationRef.current.stop();
      }
    };
  }, []);

  return (
    <View style={styles.container}>
      {particles.current.map((particle, index) => (
        <Animated.View
          key={index}
          style={[
            styles.particle,
            {
              width: particle.size,
              height: particle.size,
              transform: [
                { translateX: particle.x },
                { translateY: particle.y },
              ],
            },
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "transparent",
  },
  particle: {
    position: "absolute",
    backgroundColor: "rgba(42, 157, 143, 0.1)",
    borderRadius: 50,
  },
});
