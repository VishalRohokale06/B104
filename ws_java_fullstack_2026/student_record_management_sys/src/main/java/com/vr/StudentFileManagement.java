package com.vr;

import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.util.Scanner;

public class StudentFileManagement {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        try{
            FileWriter writer = new FileWriter("student.txt",true);

            System.out.println("Enter Student Name:");
            String name = sc.nextLine();

            System.out.println("Enter Roll Number");
            String rolNo = sc.nextLine();

            System.out.println("Enter Course:");
            String course = sc.nextLine();

            writer.write("Name :"+ name+"\n");
            writer.write("Roll No:"+rolNo+"\n");
            writer.write("Course :"+course+"\n");
            writer.write("--------------");

            writer.close();

            System.out.println("Student saved successfully");

            System.out.println("All Student Records:");

            FileReader reader = new FileReader("student.txt");

            int character;

            while ((character = reader.read()) != -1){
                System.out.print((char) character);
            }

            reader.close();
        }catch (IOException e){
            System.out.println("Error msg:"+e.getMessage());
        }
    }
}
