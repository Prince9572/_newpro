public class Intro {
    public static void main(String[] args) {
        int[] numbers = new int[5];
        String[] names = new String[3];
// store data of students in the array
        int[] rno = new int[5];
        String[] name = new String[5];
        float[] marks = new float[5];

        Student[] students = new Student[5];


        }
        //create a class
        class Student {
            int rno;
            String name;
            float marks;

            Student(int rno, String name, float marks) {
                this.rno = rno;
                this.name = name;
                this.marks = marks;
            }
    }
    class Car{
        String name;
        String color;
        int speed;
        int year;
        String engine;

        Car(String name, String color, int speed, int year, String engine){
            this.name = name;
            this.color = color;
            this.speed = speed;
            this.year = year;
            this.engine = engine;
        }
    }
}